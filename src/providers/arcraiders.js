'use strict';
const Game = require('@nekosuneprojects/arcraiders-api');

// ARC Raiders: bundled JSON plus live, keyless NekoSune Game Tracker data (codes / world, cached on disk).
function create(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError("ARC Raiders options must be an object");
  }
  return Game(options);
}

module.exports = Object.freeze({ id: 'arcraiders', create });
