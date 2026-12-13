# CLEAN07A — engine source sections

The active main and embedded R22D engines are stored in 14 ordered source fragments each. These are **not independent JavaScript modules**: they share the original IIFE and must be concatenated with no separator by `scripts/build.cjs`. Do not load the fragments directly in a browser. The generated `06-game-legacy.js` retains the exact original bytes, order, scope and line numbering. The `parts` array in `config/runtime-map.json` is authoritative; `source` remains the logical pre-split path. Edit the listed fragment, not the generated runtime. Keep UTF-8 bytes and line endings; never run a formatter across fragments independently. `npm run build` accepts intentional edits; `node scripts/build.cjs --baseline` enforces exact FIX19 bytes and is expected to fail after intentional runtime changes.

The authoritative race engine and historical online client were deliberately left untouched. Certification workers, assets, runtime paths, gameplay and protocol are unchanged. This is a preparatory source split, not a dependency/closure refactor or a performance improvement. The next semantic PR should extract one pure function with explicit inputs and outputs, characterization tests, and an explicit certification/versioning review if necessary.

## Navigation by responsibility

| Fragment | Main responsibility |
|---|---|
| `01-state-diagnostics.jsfrag` | state diagnostics |
| `02-online-network.jsfrag` | online network |
| `03-keyboard-controls.jsfrag` | keyboard controls |
| `04-track-rendering-props.jsfrag` | track rendering props |
| `05-prop-collisions-powerups.jsfrag` | prop collisions powerups |
| `06-elimination.jsfrag` | elimination |
| `07-results-loading.jsfrag` | results loading |
| `08-race-initialization-recovery-ai.jsfrag` | race initialization recovery ai |
| `09-driver-input-and-race-adapters.jsfrag` | driver input and race adapters |
| `10-simulation-and-track-catalog.jsfrag` | simulation and track catalog |
| `11-track-selection-and-race-configuration.jsfrag` | track selection and race configuration |
| `12-showroom-ui-and-camera.jsfrag` | showroom ui and camera |
| `13-race-rendering.jsfrag` | race rendering |
| `14-frame-loop-and-bootstrap.jsfrag` | frame loop and bootstrap |
