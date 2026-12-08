'use strict';
const Game = require('@nekosuneprojects/toweroffantasy-api');

// Tower of Fantasy: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("Tower of Fantasy options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'toweroffantasy', create });
