# CLI demo

The [README animation](assets/cli-demo.gif) is a rendered replay of real CLI results. It shows selected commands and a compact report summary. The CLI itself emits JSON. Playback timing is illustrative, not a performance measurement.

The demo covers country selection, raw values through stdin, and two phone libraries. Raw probes remain `unresolved` because no reviewed expectation was supplied.

[Recorded commands, summaries, and full JSON outputs](assets/demo-transcript.json) provide a static, accessible alternative to the animation. The renderer supplies the displayed `printf` values directly to the child process's stdin.

## Regenerate the result table

From the repository root:

```sh
npm ci
npm run build
node scripts/update-results.mjs
```

The result updater also refreshes exact npm artifact provenance when the input report changes. It uses registry and Git requests to verify hashes and tags.

This updates the README table and `docs/comparisons/latest.json` and `latest.md`. The report records the tested revision, working-tree state, library versions, build, dataset, and lock hashes. A committed snapshot describes that recorded run; it does not claim to track future library releases automatically.

To format a previously captured CLI report, pass its path:

```sh
node scripts/update-results.mjs results/current.json
```

Review the source-backed expectations before accepting behavior changes. Updating the report does not update the reviewed test baseline.

## Regenerate the animation

The documentation renderer requires ImageMagick and a monospace font. These are authoring tools, not CLI runtime dependencies. With `magick` on PATH, run:

```sh
node scripts/render-demo.mjs
```

The default font is macOS Menlo. On another platform, supply a local monospace font:

```sh
BPL_DEMO_FONT=/path/to/monospace.ttf node scripts/render-demo.mjs
```

This executes three real comparisons, saves their JSON transcript, and renders a looping GIF. Inspect all frames after regeneration for clipped text. Font metrics can differ between systems.
