# @nekosuneprojects/gaming-infos

**Modular game information SDK for Node.js 18+.** Version `3.1.0` brings together **23 independent game packages** in one consistent provider registry, while keeping game-specific data, APIs and optional network requests within their own modules.

> Codes and world data now update live from [NekoSune Game Tracker](https://gametracker.nekosunevr.co.uk) with no API key.

## Supported games

| Game | Provider ID | Standalone dependency | Convenience factory | Optional live features |
| --- | --- | --- | --- | --- |
| Warframe | `warframe` | `@nekosuneprojects/warframe-api@1.1.0` | `createWarframe()` | World state, live codes, `world()` summary |
| VRChat | `vrchat` | `@nekosuneprojects/vrchat-api@1.0.0` | `createVRChat()` | Public worlds, groups and avatar search |
| Genshin Impact | `genshinimpact` | `@nekosuneprojects/genshinimpact-api@1.1.0` | `createGenshinImpact()` | Enka.Network public UID showcase |
| Honkai: Star Rail | `honkaistarrail` | `@nekosuneprojects/honkaistarrail-api@1.1.0` | `createHonkaiStarRail()` | Enka.Network public UID showcase |
| Zenless Zone Zero | `zenlesszonezero` | `@nekosuneprojects/zenlesszonezero-api@1.1.0` | `createZenlessZoneZero()` | Enka.Network public UID showcase |
| Arknights: Endfield | `arknightsendfield` | `@nekosuneprojects/arknightsendfield-api@1.1.0` | `createArknightsEndfield()` | Enka.Network public UID business card |
| Neverness to Everness | `nte` | `@nekosuneprojects/nte-api@1.1.0` | `createNTE()` | Optional GitHub JSON synchronisation |
| Wuthering Waves | `wutheringwaves` | `@nekosuneprojects/wutheringwaves-api@1.1.0` | `createWutheringWaves()` | Optional GitHub JSON synchronisation |
| Helldivers 2 | `helldivers2` | `@nekosuneprojects/helldivers2-api@1.0.0` | `createHelldivers2()` | Live Galactic War / Major Orders `world()` |
| ARC Raiders | `arcraiders` | `@nekosuneprojects/arcraiders-api@1.0.0` | `createARCRaiders()` | Live events, items, ARCs, quests, traders |
| Fortnite | `fortnite` | `@nekosuneprojects/fortnite-api@1.0.0` | `createFortnite()` | Live codes, item shop `world()` |
| Tower of Fantasy | `toweroffantasy` | `@nekosuneprojects/toweroffantasy-api@1.0.0` | `createTowerOfFantasy()` | Live codes |
| Honkai Impact 3rd | `honkaiimpact3rd` | `@nekosuneprojects/honkaiimpact3rd-api@1.0.0` | `createHonkaiImpact3rd()` | Live codes |
| Borderlands (1, 2, 3, 4, TPS) | `borderlands` | `@nekosuneprojects/borderlands-api@1.0.0` | `createBorderlands()` | Live SHiFT codes, `codesFor('borderlands-3')` |
| Brawl Stars | `brawlstars` | `@nekosuneprojects/brawlstars-api@1.0.0` | `createBrawlStars()` | Live creator codes |
| Clash of Clans | `clashofclans` | `@nekosuneprojects/clashofclans-api@1.0.0` | `createClashOfClans()` | Live creator codes |
| Clash Royale | `clashroyale` | `@nekosuneprojects/clashroyale-api@1.0.0` | `createClashRoyale()` | Live creator codes |
| Cookie Run: Kingdom | `cookierunkingdom` | `@nekosuneprojects/cookierunkingdom-api@1.0.0` | `createCookieRunKingdom()` | Live coupon codes |
| Roblox (DOORS, RIVALS) | `roblox` | `@nekosuneprojects/roblox-api@1.0.0` | `createRoblox()` | Live codes, `codesFor('roblox-rivals')` |
| Guild Wars 2 | `guildwars2` | `@nekosuneprojects/guildwars2-api@1.0.0` | `createGuildWars2()` | Live WvW matchups `world()` |
| Fallout 76 | `fallout76` | `@nekosuneprojects/fallout76-api@1.0.0` | `createFallout76()` | Weekly nuke codes, event timers, schedule `world()` |
| Star Citizen | `starcitizen` | `@nekosuneprojects/starcitizen-api@1.0.0` | `createStarCitizen()` | Crowdfunding and game versions `world()` |
| AION 2 | `aion2` | `@nekosuneprojects/aion2-api@1.0.0` | `createAION2()` | Event timers, daily reset, servers `world()` |

Each provider exposes its own methods and bundled data. **The aggregator does not copy game catalogs into a single combined JSON archive.**

## Installation

```bash
npm install @nekosuneprojects/gaming-infos
```

Individual packages can be installed without `gaming-infos`:

```bash
npm install @nekosuneprojects/genshinimpact-api@1.1.0
npm install @nekosuneprojects/honkaistarrail-api@1.1.0
npm install @nekosuneprojects/zenlesszonezero-api@1.1.0
npm install @nekosuneprojects/arknightsendfield-api@1.1.0
npm install @nekosuneprojects/nte-api@1.1.0
npm install @nekosuneprojects/wutheringwaves-api@1.1.0
```

`gaming-infos` also depends on `@nekosuneprojects/warframe-api@1.1.0`, `@nekosuneprojects/vrchat-api@1.0.0` and the 15 new game packages listed above.

## Quick start

```js
const gaming = require('@nekosuneprojects/gaming-infos');

console.log(gaming.listProviders());
// ['warframe', 'vrchat', 'genshinimpact', ..., 'helldivers2', 'fortnite', 'fallout76', 'aion2']

// Game data for the 6 character-based providers:
for (const id of ['genshinimpact', 'honkaistarrail', 'zenlesszonezero',
                  'arknightsendfield', 'nte', 'wutheringwaves']) {
  const api = gaming.createClient(id);
  const game = await api.About();
  const characters = await api.characters.list();
  const codes = await api.codes.snapshot();
  console.log(game.name, characters.length, codes.Active.length);
}

// Shortcut equivalent:
const zzz = gaming.createZenlessZoneZero();
const ellen = await zzz.character('Ellen Joe');
console.log(ellen.name);
```

`createClient(game, options)` is case-insensitive for provider IDs (for example, `createClient('WARFRAME')`). Unknown game IDs raise a `RangeError`.

## Live updates (codes and world data)

Every code and world provider reads keyless live data from https://gametracker.nekosunevr.co.uk and caches it on disk, so reads keep working offline. Live codes are merged over each package's audited archive; `expired` is final.

```js
const helldivers = gaming.createHelldivers2();
const war = await helldivers.world();             // { highlights, sections, fetchedAt } (cached 60 s)

const fortnite = gaming.createFortnite();
const codes = await fortnite.codes.active();      // refreshes when the cache is >10 min old
const shop = await fortnite.world();              // item shop

const watcher = gaming.createGenshinImpact().watch({ intervalMs: 5 * 60 * 1000 });
watcher.on('codes', ({ added, expired }) => console.log(added.map(c => c.code), expired.map(c => c.code)));
watcher.on('error', err => console.warn(err.message));
```

Pass `{ live: false }` to any factory (or set `NEKOSUNE_GAMETRACKER_LIVE=0`) for archive-only, no-network reads.

## Per-game examples

### Genshin Impact

```js
const { createGenshinImpact } = require('@nekosuneprojects/gaming-infos');
const genshin = createGenshinImpact();
const amber = await genshin.character('amber');
const archive = await genshin.codes.snapshot();

// Optional public Enka.Network profile, only fetched when called:
// const profile = await genshin.enka.player('123456789');
console.log(amber.name, archive.Expired.length);
```

### Honkai: Star Rail

```js
const { createHonkaiStarRail } = require('@nekosuneprojects/gaming-infos');
const hsr = createHonkaiStarRail();
const game = await hsr.About();
const characters = await hsr.characters.list();
const candidates = await hsr.codes.unknown();
// Optional: await hsr.enka.player('601499975');
console.log(game.name, characters.length, candidates.length);
```

### Zenless Zone Zero

```js
const { createZenlessZoneZero } = require('@nekosuneprojects/gaming-infos');
const zzz = createZenlessZoneZero();
const agents = await zzz.characters.list();
const codes = await zzz.codes.candidates();
// Optional: await zzz.enka.player('1300528351');
console.log(agents.length, codes.length);
```

### Arknights: Endfield

```js
const { createArknightsEndfield } = require('@nekosuneprojects/gaming-infos');
const endfield = createArknightsEndfield();
const akekuri = await endfield.character('Akekuri');
const candidateCodes = await endfield.codes.candidates();
// Optional: await endfield.enka.businessCard('6976332004');
console.log(akekuri.name, candidateCodes.length);
```

### Neverness to Everness (NTE)

```js
const { createNTE } = require('@nekosuneprojects/gaming-infos');
const nte = createNTE();
const blackbird = await nte.character('Blackbird');
const reports = await nte.codes.reported(); // Community reports, not confirmed redemptions
console.log(blackbird.name, reports.length);
```

### Wuthering Waves

```js
const { createWutheringWaves } = require('@nekosuneprojects/gaming-infos');
const wuwa = createWutheringWaves();
const hsin = await wuwa.character('Hsin');
const candidates = await wuwa.codes.candidates(); // Date-aware source statuses
console.log(hsin.name, candidates.length);
```

### Warframe

```js
const { createWarframe } = require('@nekosuneprojects/gaming-infos');
const warframe = createWarframe({ platform: 'pc', language: 'en' });
const ash = await warframe.search('Ash');
const alerts = await warframe.api.alerts(); // Live public data
console.log(ash.total, alerts.length);
```

### VRChat

```js
const { createVRChat } = require('@nekosuneprojects/gaming-infos');
const vrchat = createVRChat({ cacheDir: './storage/vrchat' });
const localWorld = await vrchat.world('theblackcat');
const worlds = await vrchat.worlds.browse({ sort: 'popular', page: 1 });
const groups = await vrchat.groups.searchOnline('Dance', { page: 1 });
const avatars = await vrchat.avatars.searchOnline('Rindo');
console.log(localWorld.name, worlds.meta, groups.meta, avatars.successful);
```

Live VRChat searches use public third-party services whose availability may vary. No private VRChat account information or login bypass is provided.

## Offline data, live API calls and code status

Character and game metadata are read from the standalone packages' local JSON by default. Each game SDK can synchronise JSON from the `JsonData` branch of [NekoSuneProjectsNPM/game-tracker](https://github.com/NekoSuneProjectsNPM/game-tracker) with `data.sync()` / `codes.sync()`. Live codes and world data come from NekoSune Game Tracker (see *Live updates*).

The bundled redemption-code groups `Active`, `Expired` and `Unknown` describe **source-record status**, not proof of successful account redemption. Codes may expire between package releases. Individual APIs provide additional filtering such as `codes.candidates()`, `codes.reported()` (NTE), and `codes.verifiedActive()` (where available). `verifiedActive()` returns an empty list in providers without genuine redemption verification.

The Genshin Impact, Honkai: Star Rail, Zenless Zone Zero and Arknights: Endfield providers support optional, read-only **Enka.Network** public UID lookups. Those lookups initiate network calls only when invoked; they do not access private inventory, authenticate into accounts or bypass hidden showcase settings. Observe third-party rate limits.

## Registry API

| Export | Description |
| --- | --- |
| `createClient(id, options)` | Create a provider by registered game ID |
| `listProviders()` | List all 23 provider IDs |
| `providers` | Frozen mapping of all provider adapters |
| `createWarframe(options)` | Warframe |
| `createVRChat(options)` | VRChat |
| `createGenshinImpact(options)` | Genshin Impact |
| `createHonkaiStarRail(options)` | Honkai: Star Rail |
| `createZenlessZoneZero(options)` | Zenless Zone Zero |
| `createArknightsEndfield(options)` | Arknights: Endfield |
| `createNTE(options)` | Neverness to Everness |
| `createWutheringWaves(options)` | Wuthering Waves |
| `createHelldivers2`, `createARCRaiders`, `createFortnite`, `createTowerOfFantasy`, `createHonkaiImpact3rd`, `createBorderlands`, `createBrawlStars`, `createClashOfClans`, `createClashRoyale`, `createCookieRunKingdom`, `createRoblox`, `createGuildWars2`, `createFallout76`, `createStarCitizen`, `createAION2` | The 15 live Game Tracker games |

Adapter files live in `src/providers/<id>.js`, registration is in `src/registry.js`, and public exports are in `index.js`. `test/registry.test.js` exercises each adapter with local data and checks that no live network call is required for local reads.

## Migrating from 2.x

Version 3.x replaces the original monolithic API-first mirror and cached catalogs with standalone npm providers. Removed legacy functions such as `Game()`, `Characters()`, `GameCodes()`, `List()`, the old `gamecodes` convenience API, and the combined cache sync tasks are **not available** through the new registry. Switch to `createClient(game)`, then use that provider's documented methods.

## Development, CI and publishing

```bash
npm ci --ignore-scripts
npm run check
npm test
npm pack --dry-run --ignore-scripts
```

The PR workflow validates dependencies, static syntax, provider smoke tests and packaging; the latest PR build succeeded. Pull requests **never publish**. Only after merging into `main` does `.github/workflows/build-publish.yml` attempt npmjs and GitHub Packages releases of an unpublished version; manual workflow dispatch also supports selecting a registry. Publishing to npmjs automatically requires the corresponding **npm Trusted Publisher (OIDC)** configuration, and GitHub Packages publishes under `@nekosuneprojectsnpm/gaming-infos`. Confirm all exact package versions are available and regenerate the npm lockfile with integrity hashes before release where possible.

**Publish every game package version in `dependencies` to npm before pushing a `gaming-infos` version to `main`**, then run `npm install --package-lock-only` so the lockfile has their integrity hashes.

## Standalone documentation

See the per-package README files in the [game-tracker GitHub repository](https://github.com/NekoSuneProjectsNPM/game-tracker) under the corresponding `*-api` branches for full character schemas, redemption-code limitations and live API options.
