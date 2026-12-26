import {
  DIRECTION_NAMES,
  PAGES_PER_BOOK,
  ROOM_PAGE_COUNT,
  bookLabel,
  clampPage,
  decodeAddress,
  doorWalls,
  encodeAddress,
  floorNeighbor,
  formatFloor,
  formatHex,
  formatInteger,
  isBookAddress,
  isDoor,
  neighbor,
  normalizeWall,
  oppositeWall,
  resolveAlphabet,
  sanitizeRoom,
  textAddress,
  createLibrary,
} from '../core/index.js';
import { STYLES } from './styles.js';
import { TEMPLATE } from './template.js';
import { buildRoom, renderRoom, setWallVisibility } from './room-view.js';
import { Atmosphere, createGrainDataUrl } from './effects.js';
import { renderHexMap } from './hexmap.js';
import { renderShelfPicker } from './shelves.js';
import { RoomProjection } from './projection.js';

export const VERSION = '1.3.0';
const DEFAULT_TAG = 'babylonian-library';
const SCENE_WIDTH = 1000;
const SCENE_HEIGHT = 640;

function randomBetween(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function parseStart(value) {
  if (!value) return null;
  const parts = String(value).trim().split(/[,.]/);
  if (parts.length !== 3) return null;
  return sanitizeRoom({ q: parts[0], r: parts[1], z: parts[2] });
}

function bookWallFacing(z) {
  return normalizeWall(doorWalls(z)[0] + 1);
}

export class BabylonianLibraryElement extends HTMLElement {
  static get observedAttributes() {
    return ['seed', 'alphabet', 'theme', 'quality', 'start'];
  }

  constructor() {
    super();
    this._shadow = this.attachShadow({ mode: 'open' });
    this._shadow.innerHTML = `<style>${STYLES}</style>${TEMPLATE}`;
    this._library = createLibrary();
    this._location = { q: 0, r: 0, z: 0 };
    this._facing = 0;
    this._room = null;
    this._book = null;
    this._busy = false;
    this._ready = false;
    this._bound = false;
    this._attached = false;
    this._modal = null;
    this._lastFocus = null;
    this._timers = new Set();
    this._toastTimer = 0;
    this._atmosphere = null;
    this._grain = null;
    this._flat = false;
    this._shelfWall = null;
    this._shelfShelf = 0;
    this._projection = null;
    this._zoomValue = 1;
    this._perspectiveY = 0;
    this._hoverAddress = null;
    this._pendingIntent = null;
    this._busyKind = null;
    this._suppressClick = false;
    this._suppressTimer = 0;
    this._refs = this._collectRefs();
    this._boundHandlers = {};
  }

  _collectRefs() {
    const byField = (name) => this._shadow.querySelector(`[data-field="${name}"]`);
    return {
      shell: this._shadow.querySelector('.shell'),
      stage: this._shadow.querySelector('.stage'),
      scene: this._shadow.querySelector('.scene'),
      world: this._shadow.querySelector('.world'),
      viewport: this._shadow.querySelector('.viewport'),
      room: this._shadow.querySelector('.room'),
      fx: this._shadow.querySelector('.fx'),
      shade: this._shadow.querySelector('.step-shade'),
      hitLayer: byField('hit-layer'),
      flat: byField('flat'),
      flatAddress: byField('flat-address'),
      flatMap: byField('flat-map'),
      flatPicker: byField('flat-picker'),
      mapView: byField('map'),
      mapLarge: byField('map-large'),
      mapActions: byField('map-actions'),
      shelfPicker: byField('shelf-picker'),
      rotateHint: byField('rotate-hint'),
      address: byField('address'),
      gallery: byField('gallery'),
      level: byField('level'),
      announce: byField('announce'),
      toast: this._shadow.querySelector('.toast'),
      tooltip: this._shadow.querySelector('.tooltip'),
      reader: this._shadow.querySelector('.reader'),
      readerCard: this._shadow.querySelector('.reader-card'),
      pageSheet: this._shadow.querySelector('.page-sheet'),
      pageText: byField('page-text'),
      bookTitle: byField('book-title'),
      bookAddress: byField('book-address'),
      pageInput: byField('page-input'),
      pageCount: byField('page-count'),
      prev: this._shadow.querySelector('[data-action="page-prev"]'),
      next: this._shadow.querySelector('[data-action="page-next"]'),
      bookmarkButton: this._shadow.querySelector('[data-action="bookmark"]'),
      bookmarkList: byField('bookmark-list'),
      bookmarksEmpty: byField('bookmarks-empty'),
      aboutRoomPages: byField('about-room-pages'),
      aboutTexts: byField('about-texts'),
      aboutMagnitude: byField('about-magnitude'),
      aboutSeed: byField('about-seed'),
      aboutVersion: byField('about-version'),
      aboutSymbols: byField('about-symbols'),
      aboutAlphabet: byField('about-alphabet'),
      textInput: byField('text-input'),
      textResult: byField('text-result'),
      gotoInput: byField('goto-input'),
      gotoResult: byField('goto-result'),
      openTextAddress: this._shadow.querySelector('[data-action="open-text-address"]'),
    };
  }

  get seed() {
    return this.getAttribute('seed') || this._library.rawSeed;
  }

  get deepLink() {
    return this.hasAttribute('deep-link');
  }

  get remembers() {
    return this.getAttribute('remember') !== 'false';
  }

  get lowQuality() {
    return this.getAttribute('quality') === 'low';
  }

  connectedCallback() {
    if (!this._ready) {
      const link = this.deepLink ? decodeAddress(window.location.hash) : null;
      this._link = link;
      if (link && link.alphabet !== (this.getAttribute('alphabet') || '')) {
        this.setAttribute('alphabet', link.alphabet);
      }
      if (!this.hasAttribute('quality') && window.matchMedia
        && window.matchMedia('(pointer: coarse)').matches) {
        this.setAttribute('quality', 'low');
      }
      this._ready = true;
      if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
      this.setAttribute('role', 'region');
      this.setAttribute('aria-label', 'Babylonian Library');
      this._library = createLibrary({
        seed: this.getAttribute('seed') || undefined,
        alphabet: this.getAttribute('alphabet') || undefined,
      });
      this._flat = this._readView();
      this._refs.shell.classList.toggle('is-flat', this._flat);
      if (this._readFlag('rotate-hint')) this._refs.rotateHint.classList.add('is-dismissed');
      this._installGrain();
      this._fillAbout();
      this._restore();
      this._render();
      this._bind();
      this._zoom();
    }
    this._attach();
    if (!this.lowQuality && !this._prefersReducedMotion()) {
      if (!this._atmosphere) this._atmosphere = new Atmosphere(this._refs.fx);
      this._atmosphere.play();
    }
  }

  disconnectedCallback() {
    this._detach();
    if (this._atmosphere) this._atmosphere.stop();
    this._clearTimers();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (!this._ready || oldValue === newValue) return;
    if (name === 'seed' || name === 'alphabet') {
      this._closeReader();
      this._library = createLibrary({
        seed: this.getAttribute('seed') || undefined,
        alphabet: this.getAttribute('alphabet') || undefined,
      });
      this._fillAbout();
      this._render();
      this._toast(name === 'alphabet'
        ? `Alphabet: ${this._library.summary().alphabetLabel}`
        : `New library seed: ${this._library.rawSeed}`);
    } else if (name === 'start') {
      const room = parseStart(newValue);
      if (room) this._teleport(room, this._facing, false);
    } else if (name === 'quality') {
      if (this.lowQuality) {
        if (this._atmosphere) this._atmosphere.stop();
      } else {
        if (!this._atmosphere) this._atmosphere = new Atmosphere(this._refs.fx);
        this._atmosphere.play();
      }
      this._installGrain();
    } else if (name === 'theme') {
      this._updateHud();
    }
  }

  _installGrain() {
    if (this.lowQuality) {
      this.style.removeProperty('--bbl-grain');
      return;
    }
    if (!this._grain) this._grain = createGrainDataUrl();
    this.style.setProperty('--bbl-grain', `url("${this._grain}")`);
  }

  _prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  _bind() {
    if (this._bound) return;
    this._bound = true;
    this._boundHandlers.click = (event) => this._onClick(event);
    this._boundHandlers.keydown = (event) => this._onKeyDown(event);
    this._boundHandlers.pointerOver = (event) => this._onPointerOver(event);
    this._boundHandlers.pointerMove = (event) => this._onPointerMove(event);
    this._boundHandlers.pointerLeave = () => this._hideTooltip();
    this._boundHandlers.pointerDown = (event) => this._onPointerDown(event);
    this._boundHandlers.pointerUp = (event) => this._onPointerUp(event);
    this._shadow.addEventListener('click', this._boundHandlers.click);
    this.addEventListener('keydown', this._boundHandlers.keydown);
    this._refs.stage.addEventListener('pointerover', this._boundHandlers.pointerOver);
    this._refs.stage.addEventListener('pointermove', this._boundHandlers.pointerMove);
    this._refs.stage.addEventListener('pointerleave', this._boundHandlers.pointerLeave);
    this._refs.stage.addEventListener('pointerdown', this._boundHandlers.pointerDown);
    this._refs.stage.addEventListener('pointerup', this._boundHandlers.pointerUp);
    this._boundHandlers.pageChange = () => this._jumpToPage(this._refs.pageInput.value);
    this._boundHandlers.pageKey = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this._jumpToPage(this._refs.pageInput.value);
        this._refs.pageInput.blur();
      }
    };
    this._refs.pageInput.addEventListener('change', this._boundHandlers.pageChange);
    this._refs.pageInput.addEventListener('keydown', this._boundHandlers.pageKey);
    this._boundHandlers.textKey = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this._addressText();
      }
    };
    this._refs.textInput.addEventListener('keydown', this._boundHandlers.textKey);
    this._boundHandlers.gotoKey = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this._applyGoto();
      }
    };
    this._refs.gotoInput.addEventListener('keydown', this._boundHandlers.gotoKey);
  }

  _attach() {
    if (this._attached) return;
    this._attached = true;
    this._onHashChange = () => {
      if (!this.deepLink) return;
      const state = decodeAddress(window.location.hash);
      if (state) this._applyState(state, true);
    };
    this._onWindowResize = () => {
      this._zoom();
      if (this._book) this._fitPage();
    };
    window.addEventListener('hashchange', this._onHashChange);
    window.addEventListener('resize', this._onWindowResize);
    if (!this._resizeObserver && window.ResizeObserver) {
      this._resizeObserver = new ResizeObserver(() => {
        this._zoom();
        if (this._book) this._fitPage();
      });
      this._resizeObserver.observe(this._refs.stage);
    }
  }

  _detach() {
    if (!this._attached) return;
    this._attached = false;
    window.removeEventListener('hashchange', this._onHashChange);
    window.removeEventListener('resize', this._onWindowResize);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
  }

  _zoom() {
    const rect = this._refs.stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const portrait = rect.width / rect.height < 0.9;
    const fit = portrait
      ? rect.width / 760
      : Math.max(rect.width / SCENE_WIDTH, rect.height / SCENE_HEIGHT);
    const scale = Math.max(0.32, Math.min(1.85, fit));
    this._zoomValue = scale;
    this.style.setProperty('--zoom', scale.toFixed(3));
    this._updateProjection();
  }

  _updateProjection() {
    if (!this._room || !this._refs.hitLayer) return;
    const stage = this._refs.stage.getBoundingClientRect();
    if (!stage.width || !stage.height) return;
    let perspectiveY = this._perspectiveY || 281.6;
    const front = this._refs.room.querySelector(`.wall[data-wall="${this._facing}"]`);
    if (front && !this._busy) {
      const rect = front.getBoundingClientRect();
      if (rect.height > 0 && rect.height < stage.height * 4) {
        perspectiveY = (rect.top + rect.height / 2 - (stage.top + stage.height / 2)) / this._zoomValue + 320;
        this._perspectiveY = perspectiveY;
      }
    }
    this._projection = new RoomProjection({
      width: stage.width,
      height: stage.height,
      zoom: this._zoomValue,
      perspectiveY,
    });
    this._projection.update(this._room, this._facing);
  }

  _intentAt(clientX, clientY) {
    if (!this._projection) return null;
    const rect = this._refs.stage.getBoundingClientRect();
    return this._projection.intentAt(clientX - rect.left, clientY - rect.top);
  }

  _bookNode(address) {
    if (!address) return null;
    return this._refs.room.querySelector(
      `.book[data-wall="${address.wall}"][data-shelf="${address.shelf}"][data-index="${address.index}"]`,
    );
  }

  _setHover(address) {
    if (this._hoverAddress && (!address
      || this._hoverAddress.wall !== address.wall
      || this._hoverAddress.shelf !== address.shelf
      || this._hoverAddress.index !== address.index)) {
      const previous = this._bookNode(this._hoverAddress);
      if (previous) previous.classList.remove('is-hovered');
      this._hoverAddress = null;
    }
    if (address) {
      const node = this._bookNode(address);
      if (node) node.classList.add('is-hovered');
      this._hoverAddress = address;
    }
  }

  _updateSceneHover(event) {
    const intent = this._intentAt(event.clientX, event.clientY);
    const book = intent && intent.type === 'book'
      ? { wall: intent.wall, shelf: intent.shelf, index: intent.index }
      : null;
    this._setHover(book);
    if (book) {
      const tooltip = this._refs.tooltip;
      tooltip.textContent = intent.label || bookLabel(book);
      tooltip.classList.add('is-visible');
      this._positionTooltip(event);
    } else {
      this._refs.tooltip.classList.remove('is-visible');
    }
    this._refs.hitLayer.style.cursor = intent ? 'pointer' : 'default';
  }

  _fillAbout() {
    const summary = this._library.summary();
    this._refs.aboutRoomPages.textContent = formatInteger(ROOM_PAGE_COUNT);
    this._refs.aboutTexts.textContent = summary.texts;
    this._refs.aboutMagnitude.textContent = summary.magnitude;
    this._refs.aboutSymbols.textContent = String(summary.symbols);
    this._refs.aboutAlphabet.textContent = summary.alphabetLabel;
    this._refs.aboutSeed.textContent = this._library.rawSeed;
    this._refs.aboutVersion.textContent = VERSION;
    this._refs.aboutRoomPages.title = `${summary.booksPerRoom} books, ${summary.pagesPerBook} pages each`;
  }

  _restore() {
    const startRoom = parseStart(this.getAttribute('start'));
    if (startRoom) {
      this._location = startRoom;
      const stored = this._readStored();
      const sameRoom = stored && stored.q === startRoom.q && stored.r === startRoom.r && stored.z === startRoom.z;
      this._facing = sameRoom && !isDoor(startRoom.z, stored.f) ? stored.f : bookWallFacing(startRoom.z);
      this._link = null;
      return;
    }
    if (this._link) {
      const state = this._link;
      this._link = null;
      this._location = state.room;
      this._facing = state.facing;
      this._pendingBook = state.book;
      return;
    }
    if (this.remembers) {
      const stored = this._readStored();
      if (stored) {
        this._location = { q: stored.q, r: stored.r, z: stored.z };
        this._facing = isDoor(stored.z, stored.f) ? bookWallFacing(stored.z) : stored.f;
        return;
      }
    }
    this._facing = bookWallFacing(this._location.z);
  }

  _storageKey(kind) {
    return `bbl:${kind}:${this._library.rawSeed}:${this._library.alphabet}`;
  }

  _readStored() {
    try {
      const raw = window.localStorage.getItem(this._storageKey('last'));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const room = sanitizeRoom(parsed);
      if (!room) return null;
      return { ...room, f: normalizeWall(Number(parsed.f) || 0) };
    } catch (error) {
      return null;
    }
  }

  _save() {
    if (!this.remembers) return;
    try {
      window.localStorage.setItem(this._storageKey('last'), JSON.stringify({
        ...this._location,
        f: this._facing,
      }));
    } catch (error) {
      return;
    }
  }

  _render() {
    this._room = this._library.room(this._location);
    renderRoom(this._refs.room, this._room);
    this._refs.world.style.setProperty('--yaw', `${180 - this._facing * 60}deg`);
    setWallVisibility(this._refs.room, this._facing, this._facing);
    this._updateProjection();
    this._updateHud();
    this._syncHash();
    this._save();
    this._consumePending();
  }

  _consumePending() {
    if (!this._pendingBook) return;
    const pending = this._pendingBook;
    this._pendingBook = null;
    this._openBook(pending.address, pending.page, { focus: false, pending: true });
  }

  _updateHud() {
    const doors = doorWalls(this._location.z).map((wall) => DIRECTION_NAMES[wall]);
    this._refs.address.textContent = formatHex(this._location);
    this._refs.gallery.textContent = `${formatFloor(this._location.z)} | facing ${DIRECTION_NAMES[this._facing]} | corridor ${doors.join('/')}`;
    this._refs.level.textContent = `${formatFloor(this._location.z)} \u00b7 ${DIRECTION_NAMES[this._facing]}`;
    this._renderMaps();
    this._announce(`Hexagon ${this._location.q}, ${this._location.r}, level ${this._location.z}. Facing ${DIRECTION_NAMES[this._facing]}.`);
  }

  _colors() {
    const styles = getComputedStyle(this);
    return {
      accent: styles.getPropertyValue('--bbl-accent').trim() || '#e0a84e',
      muted: styles.getPropertyValue('--bbl-muted').trim() || '#a08b6f',
    };
  }

  _renderMaps() {
    if (!this._room) return;
    const { accent, muted } = this._colors();
    const levelLabel = `${formatHex(this._location)} \u00b7 ${formatFloor(this._location.z)} \u00b7 facing ${DIRECTION_NAMES[this._facing]}`;
    const options = {
      room: this._location,
      facing: this._facing,
      levelLabel,
      accent,
      muted,
    };
    if (this._refs.mapView) renderHexMap(this._refs.mapView, options);
    if (this._refs.mapLarge) renderHexMap(this._refs.mapLarge, options);
    if (this._refs.flatMap) renderHexMap(this._refs.flatMap, options);
    this._renderMapActions(accent);
    if (this._flat) this._renderFlatPanels(accent);
  }

  _renderMapActions(accent) {
    if (!this._refs.mapActions) return;
    const parts = [];
    for (let wall = 0; wall < 6; wall += 1) {
      if (isDoor(this._location.z, wall)) {
        parts.push(`<button class="btn" type="button" data-action="map-walk" data-wall="${wall}">Walk ${DIRECTION_NAMES[wall]}</button>`);
      } else {
        parts.push(`<button class="btn" type="button" data-action="map-wall" data-wall="${wall}" style="border-color:${accent}">Wall ${wall + 1} \u00b7 ${DIRECTION_NAMES[wall]}</button>`);
      }
    }
    parts.push('<button class="btn" type="button" data-action="map-shelves">Shelves here</button>');
    parts.push('<button class="btn" type="button" data-action="floor-up">Level up</button>');
    parts.push('<button class="btn" type="button" data-action="floor-down">Level down</button>');
    this._refs.mapActions.innerHTML = parts.join('');
  }

  _shelfOptions(accent) {
    const bookWalls = this._room.walls.filter((wall) => wall.kind === 'books');
    let wall = this._shelfWall;
    const current = Number.isInteger(wall) ? this._room.walls[wall] : null;
    if (!current || current.kind !== 'books') {
      wall = this._room.walls[this._facing] && this._room.walls[this._facing].kind === 'books'
        ? this._facing
        : bookWalls[0].index;
      this._shelfWall = wall;
    }
    const colors = accent ? { accent } : this._colors();
    return {
      room: this._room,
      wall,
      shelf: this._shelfShelf,
      accent: colors.accent,
    };
  }

  _renderFlatPanels(accent) {
    if (!this._refs.flatAddress) return;
    this._refs.flatAddress.textContent = `${formatHex(this._location)} \u00b7 ${formatFloor(this._location.z)} \u00b7 facing ${DIRECTION_NAMES[this._facing]}`;
    renderShelfPicker(this._refs.flatPicker, this._shelfOptions(accent));
  }

  _renderShelves() {
    if (!this._room) return;
    const options = this._shelfOptions();
    if (this._refs.shelfPicker) renderShelfPicker(this._refs.shelfPicker, options);
    if (this._flat && this._refs.flatPicker) renderShelfPicker(this._refs.flatPicker, options);
  }

  _readView() {
    return this._readFlag('view');
  }

  _readFlag(name) {
    try {
      return window.localStorage.getItem(`bbl:${name}`) === '1';
    } catch (error) {
      return false;
    }
  }

  _writeFlag(name, value) {
    try {
      window.localStorage.setItem(`bbl:${name}`, value ? '1' : '0');
    } catch (error) {
      return;
    }
  }

  _applyView(flat, persist = true) {
    this._flat = Boolean(flat);
    this._refs.shell.classList.toggle('is-flat', this._flat);
    for (const button of this._shadow.querySelectorAll('[data-action="toggle-2d"]')) {
      button.textContent = button.classList.contains('map-tool')
        ? (this._flat ? '3D' : '2D')
        : (this._flat ? '3D room' : '2D view');
    }
    if (this._flat) this._renderFlatPanels();
    else this._zoom();
    if (persist) this._writeFlag('view', this._flat);
  }

  _dismissRotate() {
    this._refs.rotateHint.classList.add('is-dismissed');
    this._writeFlag('rotate-hint', true);
  }

  _focusFlatPicker() {
    const picker = this._refs.flatPicker;
    if (!picker) return;
    picker.scrollTop = 0;
    const first = picker.querySelector('[data-shelf-wall].is-active') || picker.querySelector('[data-shelf-wall]');
    if (first) first.focus({ preventScroll: true });
  }

  _selectWall(wall) {
    const target = this._room.walls[wall];
    if (!target || target.kind !== 'books') return;
    if (this._busy) {
      this._toast('Finish the step first.');
      return;
    }
    this._faceWall(wall);
    this._shelfWall = wall;
    this._shelfShelf = 0;
    this._updateHud();
    this._syncHash();
    this._save();
    if (this._flat) {
      this._renderShelves();
      this._focusFlatPicker();
    } else {
      this._openShelves(wall);
    }
  }

  _openShelves(wall, shelf) {
    if (this._busy) {
      this._toast('Finish the step first.');
      return;
    }
    if (Number.isInteger(wall) && this._room.walls[normalizeWall(wall)]
      && this._room.walls[normalizeWall(wall)].kind === 'books') {
      this._shelfWall = normalizeWall(wall);
      const shelves = this._room.walls[this._shelfWall].shelves;
      this._shelfShelf = Number.isInteger(shelf)
        ? Math.max(0, Math.min(shelves.length - 1, shelf))
        : 0;
    }
    const options = this._shelfOptions();
    if (this._room.walls[this._facing] && this._room.walls[this._facing].kind !== 'books'
      && options.wall !== this._facing) {
      this._faceWall(options.wall);
      this._updateHud();
      this._syncHash();
      this._save();
    }
    this._renderShelves();
    if (this._flat) {
      this._focusFlatPicker();
      return;
    }
    this._openModal('shelves');
  }

  _openShelfBook(wall, shelf, index) {
    if (this._busy) {
      this._toast('Finish the step first.');
      return;
    }
    this._closeModal();
    this._openBook({ wall, shelf, index }, 1);
  }

  _randomShelfBook() {
    const options = this._shelfOptions();
    const wall = this._room.walls[options.wall];
    const shelf = wall.shelves[options.shelf];
    const index = Math.floor(Math.random() * shelf.books.length);
    this._openShelfBook(wall.index, shelf.index, index);
  }

  _copyAddress() {
    const address = encodeAddress({
      room: this._location,
      facing: this._facing,
      alphabet: this._library.alphabet,
    });
    let text = address;
    try {
      const url = new URL(window.location.href);
      url.hash = address.slice(1);
      text = url.toString();
    } catch (error) {
      text = address;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => this._toast('Address copied to the clipboard.'),
        () => this._toast(formatHex(this._location)),
      );
    } else {
      this._toast(formatHex(this._location));
    }
  }

  _announce(text) {
    this._refs.announce.textContent = text;
  }

  _toast(message) {
    const node = this._refs.toast;
    node.textContent = message;
    node.classList.add('is-visible');
    clearTimeout(this._toastTimer);
    this._toastTimer = window.setTimeout(() => node.classList.remove('is-visible'), 2200);
  }

  _after(delay, callback) {
    const id = window.setTimeout(() => {
      this._timers.delete(id);
      callback();
    }, delay);
    this._timers.add(id);
    return id;
  }

  _clearTimers() {
    for (const id of this._timers) window.clearTimeout(id);
    this._timers.clear();
    if (this._toastTimer) window.clearTimeout(this._toastTimer);
    if (this._suppressTimer) window.clearTimeout(this._suppressTimer);
  }

  _applyYaw() {
    this._refs.world.style.setProperty('--yaw', `${180 - this._facing * 60}deg`);
  }

  _turn(delta) {
    if (this._busy || this._book) return;
    const previous = this._facing;
    this._busyKind = 'turn';
    this._setBusy(true);
    this._facing = normalizeWall(this._facing + delta);
    this._applyYaw();
    setWallVisibility(this._refs.room, this._facing, previous);
    this._updateProjection();
    this._updateHud();
    this._syncHash();
    this._save();
    this._after(420, () => {
      setWallVisibility(this._refs.room, this._facing, this._facing);
      this._setBusy(false);
    });
  }

  _setBusy(value) {
    this._busy = Boolean(value);
    if (!this._busy) {
      this._busyKind = null;
      this._flushIntent();
    }
  }

  _flushIntent() {
    if (!this._pendingIntent || this._busy || this._book) return;
    const intent = this._pendingIntent;
    this._pendingIntent = null;
    this._executeIntent(intent);
  }

  _intentLabel(intent) {
    switch (intent.type) {
      case 'book':
        return `book ${intent.label || bookLabel(intent)}`;
      case 'shelf':
        return `shelf ${intent.shelf + 1} on wall ${intent.wall + 1}`;
      case 'wall':
        return `wall ${intent.wall + 1}`;
      case 'door':
        return `corridor ${DIRECTION_NAMES[intent.wall]}`;
      case 'stair-up':
        return 'the stairs up';
      case 'stair-down':
        return 'the stairs down';
      default:
        return 'the action';
    }
  }

  _dispatchIntent(intent) {
    if (!intent || this._book) return;
    if (this._busy) {
      if (this._busyKind === 'move') {
        this._toast('Wait for the room to settle.');
        return;
      }
      this._pendingIntent = intent;
      this._toast(`Queued after the step: ${this._intentLabel(intent)}.`);
      return;
    }
    this._executeIntent(intent);
  }

  _executeIntent(intent) {
    switch (intent.type) {
      case 'book':
        this._openBook({ wall: intent.wall, shelf: intent.shelf, index: intent.index }, 1);
        break;
      case 'shelf':
        this._openShelves(intent.wall, intent.shelf);
        break;
      case 'wall':
        if (intent.kind === 'books') {
          this._selectWall(intent.wall);
        } else {
          this._faceWall(intent.wall);
          this._updateHud();
          this._syncHash();
          this._save();
          this._toast(`Corridor ${DIRECTION_NAMES[intent.wall]}. Click the opening to walk.`);
        }
        break;
      case 'door':
        this._walkWall(intent.wall);
        break;
      case 'stair-up':
        this._changeFloor(1);
        break;
      case 'stair-down':
        this._changeFloor(-1);
        break;
      default:
        break;
    }
  }

  _onSceneClick(event) {
    if (this._suppressClick) {
      this._suppressClick = false;
      return;
    }
    const intent = this._intentAt(event.clientX, event.clientY);
    if (!intent) {
      this.focus({ preventScroll: true });
      return;
    }
    this._dispatchIntent(intent);
  }

  _whenIdle(callback, attempt = 0) {
    if (!this._busy) {
      callback();
      return;
    }
    if (attempt > 12) {
      this._toast('A step is still in progress.');
      return;
    }
    this._after(140, () => this._whenIdle(callback, attempt + 1));
  }

  _walkWall(wall) {
    if (this._book) return;
    const target = normalizeWall(wall);
    if (this._busy) {
      this._whenIdle(() => this._walkWall(target));
      return;
    }
    if (!isDoor(this._location.z, target)) {
      this._toast('That wall holds books.');
      return;
    }
    if (this._facing !== target) {
      this._facing = target;
      this._applyYaw();
      setWallVisibility(this._refs.room, this._facing, this._facing);
    }
    this._walk(1);
  }

  _snapYaw() {
    const world = this._refs.world;
    const previous = world.style.transition;
    world.style.transition = 'none';
    this._applyYaw();
    void world.offsetWidth;
    world.style.transition = previous;
  }

  _moveTo(location, facing, animate = true) {
    const nextModel = this._library.room(location);
    const instant = !animate || this._prefersReducedMotion();
    this._busyKind = 'move';
    this._setBusy(true);
    let fragment = null;
    this._after(instant ? 0 : 90, () => {
      fragment = buildRoom(nextModel);
    });
    if (!instant) {
      this._refs.viewport.classList.add('is-walking');
      this._refs.shade.classList.add('is-active');
    }
    this._after(instant ? 0 : 300, () => {
      this._location = location;
      this._facing = normalizeWall(facing);
      this._room = nextModel;
      this._refs.room.replaceChildren(fragment || buildRoom(nextModel));
      this._snapYaw();
      setWallVisibility(this._refs.room, this._facing, this._facing);
      this._updateProjection();
      this._refs.viewport.classList.remove('is-walking');
      this._refs.shade.classList.remove('is-active');
      if (!instant) this._refs.viewport.classList.add('is-arriving');
      this._updateHud();
      this._syncHash();
      this._save();
      this._consumePending();
      this._emit('bbl:roomchange', this.getState());
      this._after(instant ? 0 : 360, () => {
        this._refs.viewport.classList.remove('is-arriving');
        this._setBusy(false);
      });
    });
  }

  _walk(direction) {
    if (this._busy || this._book) return;
    const wall = direction >= 0 ? this._facing : oppositeWall(this._facing);
    if (!isDoor(this._location.z, wall)) {
      this._toast('A wall of books. Turn to a corridor first.');
      this._shake();
      return;
    }
    const next = neighbor(this._location, wall);
    if (!sanitizeRoom(next)) {
      this._toast('The gallery ends at the edge of the addressable library.');
      this._shake();
      return;
    }
    this._moveTo(next, this._facing, true);
  }

  _changeFloor(delta) {
    if (this._busy || this._book) return;
    this._closeModal();
    const z = this._location.z + delta;
    if (z > 1000 || z < -1000) return;
    const next = floorNeighbor(this._location, delta);
    this._moveTo(next, bookWallFacing(next.z), true);
  }

  _teleport(room, facing, animate = true) {
    const clean = sanitizeRoom(room);
    if (!clean || this._busy) return false;
    if (this._book) this._closeReader();
    this._moveTo(clean, facing || 0, animate);
    return true;
  }

  _randomRoom() {
    if (this._busy || this._book) return;
    const room = {
      q: randomBetween(-60, 60),
      r: randomBetween(-60, 60),
      z: randomBetween(-5, 5),
    };
    this._teleport(room, bookWallFacing(room.z), true);
    this._toast(`Hexagon ${room.q}, ${room.r}, level ${room.z}`);
  }

  _shake() {
    if (this._prefersReducedMotion()) return;
    this._refs.viewport.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(0)' },
      ],
      { duration: 240, easing: 'ease-out' },
    );
  }

  _faceWall(wall) {
    if (wall === this._facing) return;
    this._facing = normalizeWall(wall);
    this._applyYaw();
    setWallVisibility(this._refs.room, this._facing, this._facing);
    this._updateProjection();
  }

  _booksInRoom() {
    const books = [];
    for (const wall of this._room.walls) {
      for (const shelf of wall.shelves) {
        for (const book of shelf.books) books.push(book);
      }
    }
    return books;
  }

  _pullBook() {
    if (this._book) return;
    const books = this._booksInRoom();
    if (!books.length) return;
    const book = books[Math.floor(Math.random() * books.length)];
    this._openBook(book, 1);
  }

  _openBook(address, page, options = {}) {
    if (this._busy && !options.pending) {
      this._toast('Finish the step first.');
      return false;
    }
    if (!isBookAddress(address)) return false;
    const wall = this._room.walls[address.wall];
    if (!wall || wall.kind !== 'books') return false;
    const shelf = wall.shelves[address.shelf];
    if (!shelf) return false;
    const book = shelf.books[address.index];
    if (!book) return false;
    this._faceWall(address.wall);
    this._book = {
      address: { wall: address.wall, shelf: address.shelf, index: address.index },
      page: clampPage(page),
      seed: book.seed,
    };
    this._refs.reader.hidden = false;
    this._renderReader('open');
    this._fitPage();
    this._syncHash();
    if (options.focus !== false) {
      this._lastFocus = this._shadow.activeElement;
      this._refs.readerCard.setAttribute('tabindex', '-1');
      this._refs.readerCard.focus();
    }
    this._emit('bbl:bookopen', {
      ...this.getState(),
      title: bookLabel(address),
    });
    return true;
  }

  _renderReader(mode) {
    if (!this._book) return;
    const { address, page, seed } = this._book;
    const total = PAGES_PER_BOOK;
    this._refs.bookTitle.textContent = `Book ${bookLabel(address)}`;
    this._refs.bookAddress.textContent = `hex ${formatHex(this._location)} | ${formatFloor(this._location.z)} | ${bookLabel(address)}`;
    this._refs.pageText.textContent = this._library.lines(seed, page).join('\n');
    this._refs.pageInput.value = String(page);
    this._refs.pageCount.textContent = `${page} / ${total}`;
    this._refs.prev.disabled = page <= 1;
    this._refs.next.disabled = page >= total;
    const scroller = this._refs.pageText.closest('.reader-page');
    if (scroller) scroller.scrollTop = 0;
    if (mode === 'next' || mode === 'prev') {
      const sheet = this._refs.pageSheet;
      sheet.classList.remove('is-turning-next', 'is-turning-prev');
      requestAnimationFrame(() => {
        sheet.classList.add(mode === 'next' ? 'is-turning-next' : 'is-turning-prev');
      });
      this._emit('bbl:pageturn', { page, direction: mode });
    }
    this._refs.readerCard.setAttribute('aria-label', `Book page ${page} of ${total}`);
    this._syncBookmarkButton();
    this._announce(`Page ${page} of ${total}.`);
  }

  _applyGoto() {
    const room = parseStart(this._refs.gotoInput.value);
    if (!room) {
      this._refs.gotoResult.textContent = 'Use three integers: q, r, z.';
      return;
    }
    this._closeModal();
    if (this._teleport(room, bookWallFacing(room.z), true)) {
      this._toast(`Hexagon ${room.q}, ${room.r}, level ${room.z}`);
    }
  }

  _addressText() {
    const result = textAddress(this._refs.textInput.value);
    if (!result) {
      this._textAddress = null;
      this._refs.textResult.textContent = 'Type a phrase first.';
      this._refs.openTextAddress.hidden = true;
      return;
    }
    this._textAddress = result;
    this._refs.textResult.textContent = `hex ${formatHex(result.room)} | ${formatFloor(result.room.z)} | ${bookLabel(result.address)} | page ${result.page}`;
    this._refs.openTextAddress.hidden = false;
    this._announce(`Phrase address ${formatHex(result.room)}, ${bookLabel(result.address)}, page ${result.page}.`);
  }

  _openTextAddress() {
    if (!this._textAddress) return;
    const target = this._textAddress;
    this._closeModal();
    this._whenIdle(() => {
      this._pendingBook = { address: target.address, page: target.page };
      if (!this._teleport(target.room, target.address.wall, true)) this._pendingBook = null;
    });
  }

  _bookmarkEntry() {
    if (!this._book) return null;
    return {
      q: this._location.q,
      r: this._location.r,
      z: this._location.z,
      facing: this._facing,
      alphabet: this._library.alphabet,
      wall: this._book.address.wall,
      shelf: this._book.address.shelf,
      index: this._book.address.index,
      page: this._book.page,
      label: bookLabel(this._book.address),
      at: Date.now(),
    };
  }

  _bookmarkKey(entry) {
    return `${entry.q}.${entry.r}.${entry.z}.${entry.wall}.${entry.shelf}.${entry.index}.${entry.page}`;
  }

  _findBookmark() {
    const entry = this._bookmarkEntry();
    if (!entry) return -1;
    const key = this._bookmarkKey(entry);
    return this._bookmarks().findIndex((item) => this._bookmarkKey(item) === key);
  }

  _syncBookmarkButton() {
    if (!this._book) return;
    const active = this._findBookmark() >= 0;
    this._refs.bookmarkButton.textContent = active ? 'Remove bookmark' : 'Bookmark';
    this._refs.bookmarkButton.dataset.active = active ? 'true' : 'false';
  }

  _fitPage() {
    if (!this._book) return;
    const page = this._refs.pageText.parentElement.parentElement;
    if (!page) return;
    const width = page.clientWidth - 36;
    const height = page.clientHeight - 30;
    const byWidth = width / 48;
    const byHeight = height / 57;
    const size = Math.max(5, Math.min(13, byWidth, byHeight));
    page.style.setProperty('--page-font', `${size.toFixed(2)}px`);
  }

  _turnPage(delta) {
    if (!this._book) return;
    const next = clampPage(this._book.page + delta);
    if (next === this._book.page) return;
    const direction = delta > 0 ? 'next' : 'prev';
    this._book.page = next;
    this._renderReader(direction);
    this._syncHash();
  }

  _jumpToPage(value) {
    if (!this._book) return;
    const page = clampPage(value);
    if (page === this._book.page) {
      this._refs.pageInput.value = String(this._book.page);
      return;
    }
    const direction = page > this._book.page ? 'next' : 'prev';
    this._book.page = page;
    this._renderReader(direction);
    this._syncHash();
  }

  _closeReader() {
    if (!this._book) return;
    this._book = null;
    this._refs.reader.hidden = true;
    this._refs.pageSheet.classList.remove('is-turning-next', 'is-turning-prev');
    this._syncHash();
    this._emit('bbl:bookclose', this.getState());
    if (this._lastFocus && this._lastFocus.focus) this._lastFocus.focus();
  }

  _copyLink() {
    if (!this._book) return;
    const address = encodeAddress({
      room: this._location,
      facing: this._facing,
      alphabet: this._library.alphabet,
      book: this._book,
    });
    let text = address;
    try {
      const url = new URL(window.location.href);
      url.hash = address.slice(1);
      text = url.toString();
    } catch (error) {
      text = address;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => this._toast('Link copied to the clipboard.'),
        () => this._toast(address),
      );
    } else {
      this._toast(address);
    }
  }

  _syncHash() {
    if (!this.deepLink) return;
    const hash = encodeAddress({
      room: this._location,
      facing: this._facing,
      alphabet: this._library.alphabet,
      book: this._book,
    });
    if (window.location.hash === hash) return;
    try {
      window.history.replaceState(null, '', hash);
    } catch (error) {
      return;
    }
  }

  _setAlphabet(name) {
    const next = resolveAlphabet(name);
    if (next === this._library.alphabet) return false;
    if (this.getAttribute('alphabet') !== next) this.setAttribute('alphabet', next);
    if (this._library.alphabet === next) return true;
    if (this._book) this._closeReader();
    this._library = createLibrary({ seed: this.getAttribute('seed') || undefined, alphabet: next });
    this._fillAbout();
    this._render();
    return true;
  }

  _applyState(state, animate) {
    if (!state) return;
    if (state.alphabet) this._setAlphabet(state.alphabet);
    const facing = state.book ? state.book.address.wall : state.facing;
    if (!animate) {
      this._pendingBook = state.book;
      this._location = state.room;
      this._facing = facing;
      this._render();
      return;
    }
    this._whenIdle(() => {
      this._pendingBook = state.book;
      if (!this._teleport(state.room, facing, true)) this._pendingBook = null;
    });
  }

  _openModal(name) {
    const modal = this._shadow.querySelector(`[data-modal="${name}"]`);
    if (!modal) return;
    this._lastFocus = this._shadow.activeElement;
    this._modal = name;
    for (const other of this._shadow.querySelectorAll('[data-modal]')) {
      other.hidden = other !== modal;
    }
    modal.hidden = false;
    if (name === 'bookmarks') this._renderBookmarks();
    if (name === 'map') this._renderMaps();
    if (name === 'shelves') this._renderShelves();
    if (name === 'goto') {
      this._refs.gotoInput.value = `${this._location.q}, ${this._location.r}, ${this._location.z}`;
      this._refs.gotoResult.textContent = `Current hexagon ${formatHex(this._location)}.`;
    }
    const focusable = modal.querySelector('button, input, [tabindex]:not([tabindex="-1"])');
    if (focusable) focusable.focus();
    if (name === 'goto') {
      this._refs.gotoInput.focus();
      this._refs.gotoInput.select();
    }
  }

  _closeModal() {
    if (!this._modal) return;
    for (const modal of this._shadow.querySelectorAll('[data-modal]')) modal.hidden = true;
    this._modal = null;
    if (this._lastFocus && this._lastFocus.focus) this._lastFocus.focus();
  }

  _bookmarks() {
    try {
      const raw = window.localStorage.getItem(this._storageKey('bookmarks'));
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  _saveBookmarks(list) {
    try {
      window.localStorage.setItem(this._storageKey('bookmarks'), JSON.stringify(list.slice(0, 30)));
    } catch (error) {
      return;
    }
  }

  _toggleBookmark() {
    if (!this._book) return;
    const entry = this._bookmarkEntry();
    const key = this._bookmarkKey(entry);
    const list = this._bookmarks();
    const index = list.findIndex((item) => this._bookmarkKey(item) === key);
    if (index >= 0) {
      list.splice(index, 1);
      this._saveBookmarks(list);
      this._syncBookmarkButton();
      this._toast('Bookmark removed.');
      this._emit('bbl:bookmark', { removed: true, ...entry });
      return;
    }
    list.unshift(entry);
    this._saveBookmarks(list);
    this._syncBookmarkButton();
    this._toast(`Bookmarked ${entry.label}, page ${entry.page}.`);
    this._emit('bbl:bookmark', entry);
  }

  _removeBookmark(index) {
    const list = this._bookmarks();
    if (!list[index]) return;
    const [removed] = list.splice(index, 1);
    this._saveBookmarks(list);
    this._renderBookmarks();
    this._syncBookmarkButton();
    this._toast(`Bookmark removed: ${removed.label}.`);
  }

  _renderBookmarks() {
    const list = this._bookmarks();
    const container = this._refs.bookmarkList;
    container.replaceChildren();
    this._refs.bookmarksEmpty.style.display = list.length ? 'none' : '';
    list.forEach((entry, index) => {
      const item = document.createElement('li');
      item.className = 'bookmark-row';
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.bookmark = String(index);
      button.textContent = `${entry.label} | hex ${entry.q}.${entry.r}.${entry.z} | ${formatFloor(entry.z)} | page ${entry.page}`;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'bookmark-remove';
      remove.dataset.removeBookmark = String(index);
      remove.textContent = '\u00d7';
      remove.setAttribute('aria-label', `Remove bookmark ${entry.label}, page ${entry.page}`);
      item.append(button, remove);
      container.appendChild(item);
    });
  }

  _clearBookmarks() {
    this._saveBookmarks([]);
    this._renderBookmarks();
    this._toast('Bookmarks cleared.');
  }

  _goToBookmark(index) {
    const entry = this._bookmarks()[index];
    if (!entry) return;
    this._closeModal();
    if (entry.alphabet) this._setAlphabet(entry.alphabet);
    this._whenIdle(() => {
      this._pendingBook = {
        address: { wall: entry.wall, shelf: entry.shelf, index: entry.index },
        page: entry.page,
      };
      if (!this._teleport({ q: entry.q, r: entry.r, z: entry.z }, entry.facing, true)) this._pendingBook = null;
    });
  }

  _onClick(event) {
    const overlay = event.target.closest('.modal-overlay');
    if (overlay && event.target === overlay) {
      this._closeModal();
      return;
    }
    if (event.target === this._refs.reader) {
      this._closeReader();
      return;
    }
    if (event.target === this._refs.hitLayer) {
      this._onSceneClick(event);
      return;
    }
    const remove = event.target.closest('[data-remove-bookmark]');
    if (remove) {
      this._removeBookmark(Number(remove.dataset.removeBookmark));
      return;
    }
    const bookmark = event.target.closest('[data-bookmark]');
    if (bookmark) {
      this._goToBookmark(Number(bookmark.dataset.bookmark));
      return;
    }
    const shelfWall = event.target.closest('[data-shelf-wall]');
    if (shelfWall) {
      this._shelfWall = Number(shelfWall.dataset.shelfWall);
      this._shelfShelf = 0;
      this._renderShelves();
      return;
    }
    const shelfLevel = event.target.closest('[data-shelf-level]');
    if (shelfLevel) {
      this._shelfShelf = Number(shelfLevel.dataset.shelfLevel);
      this._renderShelves();
      return;
    }
    const pickerBook = event.target.closest('[data-open-book]');
    if (pickerBook) {
      this._openShelfBook(
        Number(pickerBook.dataset.wall),
        Number(pickerBook.dataset.shelf),
        Number(pickerBook.dataset.index),
      );
      return;
    }
    const bookNode = event.target.closest('.book');
    if (bookNode && this._refs.room.contains(bookNode)) {
      this._openBook({
        wall: Number(bookNode.dataset.wall),
        shelf: Number(bookNode.dataset.shelf),
        index: Number(bookNode.dataset.index),
      }, 1);
      return;
    }
    const actionNode = event.target.closest('[data-action]');
    if (!actionNode) {
      if (this._refs.stage.contains(event.target)) this.focus({ preventScroll: true });
      return;
    }
    const action = actionNode.dataset.action;
    switch (action) {
      case 'walk': {
        const wallNode = actionNode.closest('.wall');
        if (wallNode) this._walkWall(Number(wallNode.dataset.wall));
        else this._walk(1);
        break;
      }
      case 'turn-left':
        this._turn(-1);
        break;
      case 'turn-right':
        this._turn(1);
        break;
      case 'floor-up':
        this._changeFloor(1);
        break;
      case 'floor-down':
        this._changeFloor(-1);
        break;
      case 'book':
        this._pullBook();
        break;
      case 'goto':
        this._openModal('goto');
        break;
      case 'goto-apply':
        this._applyGoto();
        break;
      case 'random-room':
        this._randomRoom();
        break;
      case 'bookmarks':
        this._openModal('bookmarks');
        break;
      case 'help':
        this._openModal('help');
        break;
      case 'about':
        this._openModal('about');
        break;
      case 'modal-close':
        this._closeModal();
        break;
      case 'clear-bookmarks':
        this._clearBookmarks();
        break;
      case 'reader-close':
        this._closeReader();
        break;
      case 'page-prev':
        this._turnPage(-1);
        break;
      case 'page-next':
        this._turnPage(1);
        break;
      case 'bookmark':
        this._toggleBookmark();
        break;
      case 'address-text':
        this._addressText();
        break;
      case 'open-text-address':
        this._openTextAddress();
        break;
      case 'copy-link':
        this._copyLink();
        break;
      case 'copy-address':
        this._copyAddress();
        break;
      case 'map':
        this._openModal('map');
        break;
      case 'shelves':
        this._openShelves();
        break;
      case 'map-wall':
        this._selectWall(Number(actionNode.dataset.wall));
        break;
      case 'map-walk':
        this._closeModal();
        this._walkWall(Number(actionNode.dataset.wall));
        break;
      case 'map-shelves':
        this._openShelves(this._facing);
        break;
      case 'shelf-random':
        this._randomShelfBook();
        break;
      case 'toggle-2d':
        this._applyView(!this._flat);
        break;
      case 'dismiss-rotate':
        this._dismissRotate();
        break;
      default:
        break;
    }
  }

  _onKeyDown(event) {
    const key = event.key;
    if (this._modal) {
      if (key === 'Escape') {
        event.preventDefault();
        this._closeModal();
      } else if (key === 'Tab') {
        const overlay = this._shadow.querySelector(`[data-modal="${this._modal}"]`);
        if (overlay) this._trapIn(overlay, event);
      }
      return;
    }
    if (this._book) {
      if (key === 'Escape') {
        event.preventDefault();
        this._closeReader();
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        event.preventDefault();
        this._turnPage(-1);
      } else if (key === 'ArrowRight' || key === 'PageDown') {
        event.preventDefault();
        this._turnPage(1);
      } else if (key === 'Tab') {
        this._trapIn(this._refs.readerCard, event);
      }
      return;
    }
    if ((key === 'Enter' || key === ' ') && event.target && event.target.closest
      && !event.target.matches('button, input, a')) {
      const target = event.target.closest('[data-action]');
      if (target && this._shadow.contains(target)) {
        event.preventDefault();
        target.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        return;
      }
    }
    if (event.target instanceof HTMLInputElement) return;
    switch (key) {
      case 'a':
      case 'A':
      case 'ArrowLeft':
        event.preventDefault();
        this._turn(-1);
        break;
      case 'd':
      case 'D':
      case 'ArrowRight':
        event.preventDefault();
        this._turn(1);
        break;
      case 'w':
      case 'W':
      case 'ArrowUp':
        event.preventDefault();
        this._walk(1);
        break;
      case 's':
      case 'S':
      case 'ArrowDown':
        event.preventDefault();
        this._walk(-1);
        break;
      case 'q':
      case 'Q':
      case 'PageUp':
        event.preventDefault();
        this._changeFloor(1);
        break;
      case 'z':
      case 'Z':
      case 'PageDown':
        event.preventDefault();
        this._changeFloor(-1);
        break;
      case 'e':
      case 'E':
        event.preventDefault();
        this._pullBook();
        break;
      case 'g':
      case 'G':
        event.preventDefault();
        this._openModal('goto');
        break;
      case 'Escape':
        if (!this._refs.reader.hidden) this._closeReader();
        break;
      default:
        break;
    }
  }

  _trapIn(container, event) {
    const focusable = Array.from(container.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])'))
      .filter((node) => !node.disabled && node.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && this._shadow.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && this._shadow.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  _onPointerOver(event) {
    this._updateSceneHover(event);
  }

  _onPointerMove(event) {
    this._updateSceneHover(event);
  }

  _positionTooltip(event) {
    const rect = this._refs.shell.getBoundingClientRect();
    this._refs.tooltip.style.left = `${event.clientX - rect.left}px`;
    this._refs.tooltip.style.top = `${event.clientY - rect.top - 12}px`;
  }

  _hideTooltip() {
    this._refs.tooltip.classList.remove('is-visible');
    this._setHover(null);
    if (this._refs.hitLayer) this._refs.hitLayer.style.cursor = 'default';
  }

  _onPointerDown(event) {
    if (event.target.closest('.book, button, input')) return;
    this._suppressClick = false;
    this.focus({ preventScroll: true });
    this._pointerStart = { x: event.clientX, y: event.clientY, at: Date.now() };
  }

  _onPointerUp(event) {
    const start = this._pointerStart;
    this._pointerStart = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dy) > 70 || Date.now() - start.at > 900) return;
    this._suppressClick = true;
    window.clearTimeout(this._suppressTimer);
    this._suppressTimer = window.setTimeout(() => {
      this._suppressClick = false;
    }, 350);
    this._turn(dx > 0 ? -1 : 1);
  }

  _emit(name, detail) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true }));
  }

  goTo(room, facing = 0) {
    return this._teleport(room, facing, true);
  }

  openBook(address, page = 1) {
    return this._openBook(address, page);
  }

  randomBook() {
    this._pullBook();
  }

  randomRoom() {
    this._randomRoom();
  }

  getState() {
    return {
      room: { ...this._location },
      facing: this._facing,
      book: this._book
        ? { address: { ...this._book.address }, page: this._book.page }
        : null,
      seed: this._library.rawSeed,
      alphabet: this._library.alphabet,
      version: VERSION,
    };
  }

  getSummary() {
    return this._library.summary();
  }

  destroy() {
    this._clearTimers();
    this._detach();
    if (this._atmosphere) {
      this._atmosphere.destroy();
      this._atmosphere = null;
    }
    if (this._bound) {
      this._shadow.removeEventListener('click', this._boundHandlers.click);
      this.removeEventListener('keydown', this._boundHandlers.keydown);
      this._refs.stage.removeEventListener('pointerover', this._boundHandlers.pointerOver);
      this._refs.stage.removeEventListener('pointermove', this._boundHandlers.pointerMove);
      this._refs.stage.removeEventListener('pointerleave', this._boundHandlers.pointerLeave);
      this._refs.stage.removeEventListener('pointerdown', this._boundHandlers.pointerDown);
      this._refs.stage.removeEventListener('pointerup', this._boundHandlers.pointerUp);
      this._refs.pageInput.removeEventListener('change', this._boundHandlers.pageChange);
      this._refs.pageInput.removeEventListener('keydown', this._boundHandlers.pageKey);
      this._refs.textInput.removeEventListener('keydown', this._boundHandlers.textKey);
      this._refs.gotoInput.removeEventListener('keydown', this._boundHandlers.gotoKey);
      this._bound = false;
    }
  }
}

export function defineLibrary(tag = DEFAULT_TAG) {
  if (!customElements.get(tag)) customElements.define(tag, BabylonianLibraryElement);
  return tag;
}
