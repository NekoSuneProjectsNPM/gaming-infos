'use strict';
const Game = require('@nekosuneprojects/aion2-api');

// AION 2: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("AION 2 options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'aion2', create });
