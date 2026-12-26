export class BookModel {
  constructor(data) {
    this.wall = data.wall;
    this.shelf = data.shelf;
    this.index = data.index;
    this.seed = data.seed;
    this.tone = data.tone;
    this.width = data.width;
    this.height = data.height;
    this.band = data.band;
    this.lean = data.lean;
  }

  get address() {
    return { wall: this.wall, shelf: this.shelf, index: this.index };
  }

  get label() {
    return `W${this.wall + 1} S${this.shelf + 1} B${this.index + 1}`;
  }
}

export class ShelfModel {
  constructor(data) {
    this.wall = data.wall;
    this.index = data.index;
    this.seed = data.seed;
    this.books = data.books;
  }

  book(index) {
    return this.books[index] || null;
  }
}

export class WallModel {
  constructor(data) {
    this.index = data.index;
    this.kind = data.kind;
    this.seed = data.seed;
    this.shelves = data.shelves;
  }

  get isDoor() {
    return this.kind === 'door';
  }

  shelf(index) {
    return this.shelves[index] || null;
  }
}

export class RoomModel {
  constructor(data) {
    this.q = data.q;
    this.r = data.r;
    this.z = data.z;
    this.key = data.key;
    this.seed = data.seed;
    this.doors = data.doors;
    this.walls = data.walls;
  }

  wall(index) {
    return this.walls[index] || null;
  }

  get bookWalls() {
    return this.walls.filter((wall) => wall.kind === 'books');
  }

  book(address) {
    if (!address) return null;
    const wall = this.wall(address.wall);
    if (!wall || wall.kind !== 'books') return null;
    const shelf = wall.shelf(address.shelf);
    if (!shelf) return null;
    return shelf.book(address.index);
  }
}
