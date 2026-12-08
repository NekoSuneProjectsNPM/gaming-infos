'use strict';
const Game = require('@nekosuneprojects/guildwars2-api');

// Guild Wars 2: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("Guild Wars 2 options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'guildwars2', create });
