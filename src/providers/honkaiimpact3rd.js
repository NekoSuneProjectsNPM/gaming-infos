'use strict';
const Game = require('@nekosuneprojects/honkaiimpact3rd-api');

// Honkai Impact 3rd: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("Honkai Impact 3rd options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'honkaiimpact3rd', create });
