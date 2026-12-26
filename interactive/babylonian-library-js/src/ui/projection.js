const DEG = Math.PI / 180;
const SCENE_WIDTH = 1000;
const SCENE_HEIGHT = 640;
const PERSPECTIVE = 520;
const APOTHEM = 330;
const WALL_WIDTH = 381;
const WALL_HEIGHT = 440;
const PERSPECTIVE_Y = 281.6;
const NEAR = 30;

const SHELF_TOP = 14;
const SHELF_BOTTOM = 6;
const SHELF_SIDE = 12;
const SHELF_PADDING = 2;
const SHELF_PADDING_BOTTOM = 7;
const BOOK_GAP = 1;
const SHELF_COUNT = 5;

function normalizeAngle(value) {
  return ((value + 540) % 360) - 180;
}

function isVisible(relative) {
  return Math.abs(normalizeAngle(relative)) <= 100;
}

function cameraPoint(x, y, relative) {
  const theta = relative * DEG;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  return {
    x: x * cos - APOTHEM * sin,
    y,
    depth: APOTHEM * cos + x * sin,
  };
}

function clipNear(points) {
  const output = [];
  for (let index = 0; index < points.length; index += 1) {
    const current = points[index];
    const next = points[(index + 1) % points.length];
    const currentIn = current.depth >= NEAR;
    const nextIn = next.depth >= NEAR;
    if (currentIn && nextIn) {
      output.push(next);
    } else if (currentIn !== nextIn) {
      const ratio = (NEAR - current.depth) / (next.depth - current.depth);
      output.push({
        x: current.x + (next.x - current.x) * ratio,
        y: current.y + (next.y - current.y) * ratio,
        depth: NEAR,
      });
    }
  }
  return output;
}

function clipRect(points, width, height) {
  const edges = [
    { inside: (p) => p.x >= 0, at: (a, b) => intersect(a, b, 'x', 0) },
    { inside: (p) => p.x <= width, at: (a, b) => intersect(a, b, 'x', width) },
    { inside: (p) => p.y >= 0, at: (a, b) => intersect(a, b, 'y', 0) },
    { inside: (p) => p.y <= height, at: (a, b) => intersect(a, b, 'y', height) },
  ];
  let output = points;
  for (const edge of edges) {
    if (!output.length) return output;
    const input = output;
    output = [];
    for (let index = 0; index < input.length; index += 1) {
      const current = input[index];
      const next = input[(index + 1) % input.length];
      const currentIn = edge.inside(current);
      const nextIn = edge.inside(next);
      if (currentIn && nextIn) {
        output.push(next);
      } else if (currentIn !== nextIn) {
        output.push(edge.at(current, next));
        if (nextIn) output.push(next);
      }
    }
  }
  return output;
}

function intersect(a, b, axis, value) {
  const ratio = (value - a[axis]) / (b[axis] - a[axis]);
  return {
    x: a.x + (b.x - a.x) * ratio,
    y: a.y + (b.y - a.y) * ratio,
  };
}

function polygonDepth(points) {
  let total = 0;
  for (const point of points) total += point.depth;
  return points.length ? total / points.length : 0;
}

function pointInPolygon(x, y, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    const a = points[i];
    const b = points[j];
    if ((a.y > y) !== (b.y > y)
      && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) {
      inside = !inside;
    }
  }
  return inside;
}

function bounds(points) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const point of points) {
    if (point.x < minX) minX = point.x;
    if (point.y < minY) minY = point.y;
    if (point.x > maxX) maxX = point.x;
    if (point.y > maxY) maxY = point.y;
  }
  return { minX, minY, maxX, maxY };
}

export class RoomProjection {
  constructor(options = {}) {
    this.width = Math.max(1, options.width || 1);
    this.height = Math.max(1, options.height || 1);
    this.zoom = options.zoom || 1;
    this.perspectiveY = options.perspectiveY || PERSPECTIVE_Y;
    this.room = null;
    this.facing = 0;
    this.regions = [];
    this.walls = [];
    this._layoutRoomKey = null;
    this._layouts = new Map();
  }

  update(room, facing) {
    this.room = room;
    this.facing = facing;
    this.regions = [];
    this.walls = [];
    if (!room) return;
    if (this._layoutRoomKey !== `${room.key}:${room.seed}`) {
      this._layouts.clear();
      this._layoutRoomKey = `${room.key}:${room.seed}`;
    }

    for (const wall of room.walls) {
      const relative = normalizeAngle((wall.index - facing) * 60);
      const visible = isVisible(relative);
      const wallDepth = APOTHEM * Math.cos(relative * DEG);
      const shape = this._projectRect(-WALL_WIDTH / 2, -WALL_HEIGHT / 2, WALL_WIDTH, WALL_HEIGHT, relative);
      const wallPolygon = shape.points;
      const wallRegion = this._region({
        type: 'wall',
        wall: wall.index,
        kind: wall.kind,
        priority: 0,
        local: { x: -WALL_WIDTH / 2, y: -WALL_HEIGHT / 2, w: WALL_WIDTH, h: WALL_HEIGHT },
        relative,
        points: wallPolygon,
        depth: wallDepth,
        wallDepth,
      });
      this.walls.push({
        index: wall.index,
        kind: wall.kind,
        visible,
        polygon: wallPolygon,
        region: wallRegion,
      });
      if (!visible) continue;

      if (wallRegion) this.regions.push(wallRegion);
      if (wall.kind === 'books') {
        this._addBookWall(wall, relative, wallDepth);
      } else {
        this._addDoorWall(wall, relative, wallDepth);
      }
    }

    this.regions.sort((left, right) => (left.wallDepth - right.wallDepth) || (right.priority - left.priority));
  }

  intentAt(x, y) {
    if (!this.regions.length) return null;
    if (x < 0 || y < 0 || x > this.width || y > this.height) return null;
    for (const region of this.regions) {
      if (x < region.bounds.minX || x > region.bounds.maxX
        || y < region.bounds.minY || y > region.bounds.maxY) continue;
      if (pointInPolygon(x, y, region.points)) return region;
    }
    return null;
  }

  _addBookWall(wall, relative, wallDepth) {
    const layout = this._bookLayout(wall);
    for (const shelf of layout.shelves) {
      const region = this._region({
        type: 'shelf',
        wall: wall.index,
        shelf: shelf.index,
        priority: 2,
        local: shelf.local,
        relative,
        wallDepth,
      });
      if (region) this.regions.push(region);
    }
    for (const book of layout.books) {
      const region = this._region({
        type: 'book',
        wall: wall.index,
        shelf: book.shelf,
        index: book.index,
        label: book.label,
        priority: 5,
        local: book.local,
        relative,
        wallDepth,
      });
      if (region) this.regions.push(region);
    }
  }

  _addDoorWall(wall, relative, wallDepth) {
    const doorway = {
      x: -78,
      y: WALL_HEIGHT / 2 - 306,
      w: 156,
      h: 306,
    };
    const door = this._region({
      type: 'door',
      wall: wall.index,
      priority: 4,
      local: doorway,
      relative,
      wallDepth,
    });
    if (door) this.regions.push(door);

    const stairWidth = 58;
    const stairHeight = 188;
    const stairY = WALL_HEIGHT / 2 - stairHeight;
    const up = this._region({
      type: 'stair-up',
      wall: wall.index,
      priority: 4,
      local: { x: -WALL_WIDTH / 2 + 14, y: stairY, w: stairWidth, h: stairHeight },
      relative,
      wallDepth,
    });
    const down = this._region({
      type: 'stair-down',
      wall: wall.index,
      priority: 4,
      local: { x: WALL_WIDTH / 2 - 14 - stairWidth, y: stairY, w: stairWidth, h: stairHeight },
      relative,
      wallDepth,
    });
    if (up) this.regions.push(up);
    if (down) this.regions.push(down);
  }

  _bookLayout(wall) {
    if (this._layouts.has(wall.index)) return this._layouts.get(wall.index);
    const rowHeight = (WALL_HEIGHT - SHELF_TOP - SHELF_BOTTOM) / SHELF_COUNT;
    const innerWidth = WALL_WIDTH - SHELF_SIDE * 2 - SHELF_PADDING * 2;
    const shelves = [];
    const books = [];
    for (const shelf of wall.shelves) {
      const rowTop = -WALL_HEIGHT / 2 + SHELF_TOP + shelf.index * rowHeight;
      const bottom = rowTop + rowHeight - SHELF_PADDING_BOTTOM;
      let total = BOOK_GAP * Math.max(0, shelf.books.length - 1);
      for (const book of shelf.books) total += book.width;
      const shelfContentWidth = Math.max(innerWidth, total);
      shelves.push({
        index: shelf.index,
        local: {
          x: -WALL_WIDTH / 2 + SHELF_SIDE,
          y: rowTop,
          w: shelfContentWidth + SHELF_PADDING * 2,
          h: rowHeight,
        },
      });
      let cursor = (shelfContentWidth - total) / 2;
      for (const book of shelf.books) {
        books.push({
          shelf: shelf.index,
          index: book.index,
          label: book.label,
          local: {
            x: -WALL_WIDTH / 2 + SHELF_SIDE + SHELF_PADDING + cursor,
            y: bottom - book.height,
            w: book.width,
            h: book.height,
          },
        });
        cursor += book.width + BOOK_GAP;
      }
    }
    const layout = { shelves, books };
    this._layouts.set(wall.index, layout);
    return layout;
  }

  _projectRect(x, y, width, height, relative) {
    const corners = [
      cameraPoint(x, y, relative),
      cameraPoint(x + width, y, relative),
      cameraPoint(x + width, y + height, relative),
      cameraPoint(x, y + height, relative),
    ];
    return this._finish(corners);
  }

  _region(data) {
    let points = data.points;
    let depth = data.depth;
    if (!points) {
      const shape = this._projectRect(data.local.x, data.local.y, data.local.w, data.local.h, data.relative);
      points = shape.points;
      depth = shape.depth;
    }
    if (!points || points.length < 3) return null;
    const box = bounds(points);
    if (box.maxX - box.minX < 0.4 || box.maxY - box.minY < 0.4) return null;
    const region = {
      type: data.type,
      wall: data.wall,
      priority: data.priority || 0,
      points,
      bounds: box,
      depth: depth || 0,
      wallDepth: data.wallDepth === undefined ? (depth || 0) : data.wallDepth,
    };
    if (data.shelf !== undefined) region.shelf = data.shelf;
    if (data.index !== undefined) region.index = data.index;
    if (data.label) region.label = data.label;
    if (data.kind) region.kind = data.kind;
    return region;
  }

  _finish(corners) {
    const clipped = clipNear(corners);
    if (clipped.length < 3) return { points: [], depth: 0 };
    const depth = polygonDepth(clipped);
    const projected = clipped.map((point) => ({
      x: this.width / 2 + (point.x * PERSPECTIVE / point.depth) * this.zoom,
      y: this.height / 2 + ((this.perspectiveY - SCENE_HEIGHT / 2) + point.y * PERSPECTIVE / point.depth) * this.zoom,
    }));
    const stage = clipRect(projected, this.width, this.height);
    if (stage.length < 3) return { points: [], depth };
    return {
      points: stage.map((point) => ({
        x: Math.min(this.width, Math.max(0, point.x)),
        y: Math.min(this.height, Math.max(0, point.y)),
      })),
      depth,
    };
  }
}
