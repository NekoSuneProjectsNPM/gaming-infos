'use strict';
const Game = require('@nekosuneprojects/fallout76-api');

// Fallout 76: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("Fallout 76 options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'fallout76', create });
