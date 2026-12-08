'use strict';
const warframe = require('./providers/warframe');
const vrchat = require('./providers/vrchat');
const genshinimpact = require('./providers/genshinimpact');
const honkaistarrail = require('./providers/honkaistarrail');
const zenlesszonezero = require('./providers/zenlesszonezero');
const arknightsendfield = require('./providers/arknightsendfield');
const nte = require('./providers/nte');
const wutheringwaves = require('./providers/wutheringwaves');
const helldivers2 = require('./providers/helldivers2');
const arcraiders = require('./providers/arcraiders');
const fortnite = require('./providers/fortnite');
const toweroffantasy = require('./providers/toweroffantasy');
const honkaiimpact3rd = require('./providers/honkaiimpact3rd');
const borderlands = require('./providers/borderlands');
const brawlstars = require('./providers/brawlstars');
const clashofclans = require('./providers/clashofclans');
const clashroyale = require('./providers/clashroyale');
const cookierunkingdom = require('./providers/cookierunkingdom');
const roblox = require('./providers/roblox');
const guildwars2 = require('./providers/guildwars2');
const fallout76 = require('./providers/fallout76');
const starcitizen = require('./providers/starcitizen');
const aion2 = require('./providers/aion2');

const providers = Object.freeze({ warframe, vrchat, genshinimpact, honkaistarrail, zenlesszonezero, arknightsendfield, nte, wutheringwaves, helldivers2, arcraiders, fortnite, toweroffantasy, honkaiimpact3rd, borderlands, brawlstars, clashofclans, clashroyale, cookierunkingdom, roblox, guildwars2, fallout76, starcitizen, aion2 });

function listProviders() { return Object.keys(providers); }

function createClient(game, options = {}) {
  if (typeof game !== 'string' || !game.trim()) {
    throw new TypeError('Game must be a non-empty string');
  }
  const key = game.trim().toLowerCase();
  if (!Object.hasOwn(providers, key)) {
    throw new RangeError(`Game provider not installed: ${game}`);
  }
  return providers[key].create(options);
}

function createWarframe(options = {}) { return createClient('warframe', options); }
function createVRChat(options = {}) { return createClient('vrchat', options); }
function createGenshinImpact(options = {}) { return createClient('genshinimpact', options); }
function createHonkaiStarRail(options = {}) { return createClient('honkaistarrail', options); }
function createZenlessZoneZero(options = {}) { return createClient('zenlesszonezero', options); }
function createArknightsEndfield(options = {}) { return createClient('arknightsendfield', options); }
function createNTE(options = {}) { return createClient('nte', options); }
function createWutheringWaves(options = {}) { return createClient('wutheringwaves', options); }
function createHelldivers2(options = {}) { return createClient('helldivers2', options); }
function createARCRaiders(options = {}) { return createClient('arcraiders', options); }
function createFortnite(options = {}) { return createClient('fortnite', options); }
function createTowerOfFantasy(options = {}) { return createClient('toweroffantasy', options); }
function createHonkaiImpact3rd(options = {}) { return createClient('honkaiimpact3rd', options); }
function createBorderlands(options = {}) { return createClient('borderlands', options); }
function createBrawlStars(options = {}) { return createClient('brawlstars', options); }
function createClashOfClans(options = {}) { return createClient('clashofclans', options); }
function createClashRoyale(options = {}) { return createClient('clashroyale', options); }
function createCookieRunKingdom(options = {}) { return createClient('cookierunkingdom', options); }
function createRoblox(options = {}) { return createClient('roblox', options); }
function createGuildWars2(options = {}) { return createClient('guildwars2', options); }
function createFallout76(options = {}) { return createClient('fallout76', options); }
function createStarCitizen(options = {}) { return createClient('starcitizen', options); }
function createAION2(options = {}) { return createClient('aion2', options); }

module.exports = { createClient, createWarframe, createVRChat, createGenshinImpact, createHonkaiStarRail, createZenlessZoneZero, createArknightsEndfield, createNTE, createWutheringWaves, createHelldivers2, createARCRaiders, createFortnite, createTowerOfFantasy, createHonkaiImpact3rd, createBorderlands, createBrawlStars, createClashOfClans, createClashRoyale, createCookieRunKingdom, createRoblox, createGuildWars2, createFallout76, createStarCitizen, createAION2, listProviders, providers };
