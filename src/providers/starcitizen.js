'use strict';
const Game = require('@nekosuneprojects/starcitizen-api');

// Star Citizen: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("Star Citizen options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'starcitizen', create });
