export const TEMPLATE = `
<div class="shell" part="shell">
  <div class="stage" part="stage">
    <div class="viewport">
      <div class="scene">
        <div class="world">
          <div class="room" part="room"></div>
        </div>
      </div>
    </div>
    <div class="vignette"></div>
    <div class="grain"></div>
    <canvas class="fx"></canvas>
    <div class="step-shade"></div>
    <div class="hit-layer" data-field="hit-layer"></div>
  </div>

  <div class="flat" data-field="flat">
    <div class="flat-head">
      <div class="flat-title">
        <span class="chip-label">2D gallery</span>
        <span class="flat-address" data-field="flat-address">0.0.0</span>
      </div>
      <div class="flat-actions">
        <button class="btn" type="button" data-action="map">Full map</button>
        <button class="btn" type="button" data-action="goto">Go to</button>
        <button class="btn" type="button" data-action="bookmarks">Bookmarks</button>
        <button class="btn" type="button" data-action="toggle-2d">3D room</button>
      </div>
    </div>
    <div class="flat-body">
      <div class="flat-map" data-field="flat-map"></div>
      <div class="flat-picker" data-field="flat-picker"></div>
    </div>
  </div>

  <div class="hud hud-top">
    <button class="chip" type="button" data-action="copy-address" title="Copy this address">
      <span class="chip-label">Hexagon</span>
      <span class="chip-value" data-field="address">0.0.0</span>
      <span class="chip-sub" data-field="gallery">gallery</span>
    </button>
    <div class="actions">
      <button class="btn" type="button" data-action="book">Pull a book</button>
      <button class="btn" type="button" data-action="goto">Go to</button>
      <button class="btn" type="button" data-action="random-room">Random room</button>
      <button class="btn" type="button" data-action="bookmarks">Bookmarks</button>
      <button class="btn btn-icon" type="button" data-action="help" title="Help" aria-label="Help">?</button>
      <button class="btn btn-icon" type="button" data-action="about" title="About" aria-label="About">i</button>
    </div>
  </div>

  <div class="hud hud-bottom">
    <div class="hints">
      <kbd>A</kbd> <kbd>D</kbd> turn | <kbd>W</kbd> <kbd>S</kbd> walk | <kbd>Q</kbd> <kbd>Z</kbd> level | <kbd>E</kbd> book | click a spine
    </div>
    <div class="pad" role="group" aria-label="Movement controls">
      <button class="pad-btn" type="button" data-action="turn-left" aria-label="Turn left" title="Turn left">&#8249;</button>
      <button class="pad-btn" type="button" data-action="walk" aria-label="Walk forward" title="Walk forward">&#8593;</button>
      <button class="pad-btn" type="button" data-action="turn-right" aria-label="Turn right" title="Turn right">&#8250;</button>
      <button class="pad-btn" type="button" data-action="floor-up" aria-label="Climb one level" title="Climb one level">&#8679;</button>
      <button class="pad-btn" type="button" data-action="book" aria-label="Pull a book" title="Pull a book">B</button>
      <button class="pad-btn" type="button" data-action="floor-down" aria-label="Descend one level" title="Descend one level">&#8681;</button>
    </div>
    <div class="map-wrap">
      <div class="map-tools">
        <button class="map-tool" type="button" data-action="map" title="Open the full hexagon map">Map</button>
        <button class="map-tool" type="button" data-action="shelves" title="Browse the shelves">Books</button>
        <button class="map-tool" type="button" data-action="toggle-2d" title="Switch to the 2D gallery">2D</button>
      </div>
      <div class="hexmap" data-field="map" aria-label="Current hexagon map"></div>
      <span class="minimap-label" data-field="level">Level 0</span>
    </div>
  </div>

  <div class="rotate-hint" data-field="rotate-hint">
    <div class="rotate-copy">
      <span class="rotate-phone" aria-hidden="true"></span>
      <div>
        <b>Turn the phone for the 3D room</b>
        <p>The map and the shelves work in portrait as well.</p>
      </div>
    </div>
    <div class="rotate-actions">
      <button class="btn" type="button" data-action="toggle-2d">2D view</button>
      <button class="btn" type="button" data-action="map">Map</button>
      <button class="btn btn-icon" type="button" data-action="dismiss-rotate" aria-label="Dismiss the rotation hint">x</button>
    </div>
  </div>

  <div class="toast" role="status" aria-live="polite"></div>
  <div class="tooltip" aria-hidden="true"></div>

  <div class="reader" hidden part="reader">
    <div class="reader-card" role="dialog" aria-modal="true" aria-label="Book page">
      <div class="reader-head">
        <div>
          <div class="reader-title" data-field="book-title">Book</div>
          <div class="reader-sub" data-field="book-address"></div>
        </div>
        <button class="rbtn" type="button" data-action="reader-close">Close</button>
      </div>
      <div class="reader-page">
        <div class="page-sheet">
          <pre class="page-text" data-field="page-text"></pre>
        </div>
      </div>
      <div class="reader-foot">
        <div class="reader-nav">
          <button class="rbtn" type="button" data-action="page-prev" aria-label="Previous page">Prev</button>
          <input class="page-input" data-field="page-input" inputmode="numeric" value="1" aria-label="Page number">
          <span class="page-count" data-field="page-count">1 / 410</span>
          <button class="rbtn" type="button" data-action="page-next" aria-label="Next page">Next</button>
        </div>
        <div class="reader-nav">
          <button class="rbtn" type="button" data-action="bookmark">Bookmark</button>
          <button class="rbtn" type="button" data-action="copy-link">Copy link</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay" data-modal="map" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Hexagon map">
      <button class="btn btn-icon modal-close" type="button" data-action="modal-close" aria-label="Close map">x</button>
      <h2>Hexagon map</h2>
      <p>One hexagon, six walls. The arrow is your view. Gold walls hold books, the broken walls with an arrow open into the next hexagon.</p>
      <div class="map-large" data-field="map-large"></div>
      <ul class="map-legend">
        <li><i class="legend-books"></i> books, click for shelves</li>
        <li><i class="legend-door"></i> corridor, click to walk</li>
        <li><i class="legend-facing"></i> your view</li>
      </ul>
      <div class="map-actions" data-field="map-actions"></div>
      <div class="modal-actions">
        <button class="btn" type="button" data-action="modal-close">Close</button>
      </div>
    </div>
  </div>

  <div class="modal-overlay" data-modal="shelves" hidden>
    <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Shelves">
      <button class="btn btn-icon modal-close" type="button" data-action="modal-close" aria-label="Close shelves">x</button>
      <h2>Shelves</h2>
      <p>Four book walls, five shelves, thirty-two books each. Choose a wall, then a shelf, then a book.</p>
      <div class="shelf-picker" data-field="shelf-picker"></div>
      <div class="modal-actions">
        <button class="btn" type="button" data-action="modal-close">Close</button>
      </div>
    </div>
  </div>

  <div class="modal-overlay" data-modal="help" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Help">
      <button class="btn btn-icon modal-close" type="button" data-action="modal-close" aria-label="Close help">x</button>
      <h2>How to walk the library</h2>
      <p>The library is one hexagonal gallery after another. Four walls hold books, two opposite walls open into the next hexagon, and the vestibule holds stairs and a mirror.</p>
      <h3>Controls</h3>
      <ul>
        <li><b>A</b> / <b>Left</b> and <b>D</b> / <b>Right</b>: turn by one wall.</li>
        <li><b>W</b> / <b>Up</b>: walk through the door ahead. <b>S</b> / <b>Down</b>: walk back.</li>
        <li><b>Q</b> / <b>PageUp</b>: climb one level. <b>Z</b> / <b>PageDown</b>: descend one level.</li>
        <li><b>E</b>: pull a random book from this room.</li>
        <li><b>G</b>: go to typed coordinates in one step.</li>
        <li>Click any spine, or any doorway, with the pointer.</li>
        <li>On touch screens, use the pad in the lower left: turn, walk, climb, descend, pull a book.</li>
        <li>In the reader: <b>Left</b> / <b>Right</b>, <b>PageUp</b> / <b>PageDown</b>, <b>Esc</b> to close.</li>
      </ul>
      <h3>Reading the map</h3>
      <p>The map in the lower right shows the hexagon from above. Gold lines are book walls with shelf marks, broken lines with an arrow are corridors, and the arrow from the centre is your view. Click a wall on the map to face it, click a corridor to walk. The <b>Books</b> button opens every shelf as a grid.</p>
      <h3>The address</h3>
      <p>The chip in the corner shows the hexagon as <code>q.r.z</code>. Every address is permanent: the same numbers always open the same room, the same shelf, the same page.</p>
      <div class="modal-actions">
        <button class="btn" type="button" data-action="modal-close">Got it</button>
      </div>
    </div>
  </div>

  <div class="modal-overlay" data-modal="about" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-label="About">
      <button class="btn btn-icon modal-close" type="button" data-action="modal-close" aria-label="Close about">x</button>
      <h2>The Library of Babel</h2>
      <p>A working hexagonal library after Jorge Luis Borges: every room holds the same shelves, every shelf the same books, and no two books are alike.</p>
      <h3>The numbers</h3>
      <ul>
        <li>640 books per hexagon: 4 walls, 5 shelves, 32 books per shelf.</li>
        <li>410 pages of 3,200 characters per book.</li>
        <li><b data-field="about-symbols">25</b> symbols in the <b data-field="about-alphabet">Borges</b> alphabet.</li>
        <li>Pages in one hexagon: <b data-field="about-room-pages">0</b>.</li>
        <li>Distinct texts: <b data-field="about-texts">0</b>, about <b data-field="about-magnitude">0</b>.</li>
      </ul>
      <h3>How it works</h3>
      <p>Nothing is stored and nothing is generated in advance. A 32-bit hash of the seed and the coordinates produces the room, its shelves, its books and every character of every page on demand. Any page is reachable in constant time, so page 397 costs exactly as much as page 1.</p>
      <p>This library is a separate copy with the seed <code data-field="about-seed">babylon</code>. Change the attribute to give your own site a library of its own.</p>
      <p class="bookmark-empty">Vanilla JavaScript, CSS and HTML. No build step, no dependencies, no network requests.</p>
      <h3>Address a text</h3>
      <p>Every phrase has a permanent address in this copy of the library. This is a deterministic mapping, not a search: the page at that address will hold other letters.</p>
      <div class="address-form">
        <input class="text-input" type="text" data-field="text-input" maxlength="240" placeholder="a phrase" aria-label="Phrase to address">
        <button class="btn" type="button" data-action="address-text">Address</button>
      </div>
      <p class="address-result" data-field="text-result" role="status">Type a phrase to see its address.</p>
      <button class="btn" type="button" data-action="open-text-address" hidden>Open that page</button>
      <h3>Project</h3>
      <p>
        <a href="https://github.com/smartlegionlab/babylonian-library-js" target="_blank" rel="noopener">github.com/smartlegionlab/babylonian-library-js</a><br>
        version <b data-field="about-version">1.3.0</b><br>
        <a href="https://smartlegionlab.github.io" target="_blank" rel="noopener">smartlegionlab.github.io</a>
      </p>
      <div class="modal-actions">
        <button class="btn" type="button" data-action="modal-close">Close</button>
      </div>
    </div>
  </div>

  <div class="modal-overlay" data-modal="goto" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Go to address">
      <button class="btn btn-icon modal-close" type="button" data-action="modal-close" aria-label="Close go to">x</button>
      <h2>Go to address</h2>
      <p>Every hexagon is one hash away. Enter q, r and level z, separated by commas or dots.</p>
      <div class="address-form">
        <input class="text-input" type="text" data-field="goto-input" placeholder="12, -4, 3" aria-label="Hexagon address">
        <button class="btn" type="button" data-action="goto-apply">Go</button>
      </div>
      <p class="address-result" data-field="goto-result" role="status"></p>
      <div class="modal-actions">
        <button class="btn" type="button" data-action="modal-close">Cancel</button>
      </div>
    </div>
  </div>

  <div class="modal-overlay" data-modal="bookmarks" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Bookmarks">
      <button class="btn btn-icon modal-close" type="button" data-action="modal-close" aria-label="Close bookmarks">x</button>
      <h2>Bookmarks</h2>
      <p class="bookmark-empty" data-field="bookmarks-empty">No bookmarks yet. Open a book and press Bookmark.</p>
      <ul class="bookmark-list" data-field="bookmark-list"></ul>
      <div class="modal-actions">
        <button class="btn" type="button" data-action="clear-bookmarks">Clear all</button>
        <button class="btn" type="button" data-action="modal-close">Close</button>
      </div>
    </div>
  </div>

  <p class="sr-only" aria-live="polite" data-field="announce"></p>
</div>
`;
