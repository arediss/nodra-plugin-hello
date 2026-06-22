# nodra-plugin-hello

A reference example plugin that shows the three main extension points in one
small, self-contained package: it registers a **block** (a draggable "Hello"
item, `mdi:hand-wave`), a custom **node type** (`hello`, rendered with
`@xyflow` handles), and a side **panel** that reads the live flow and counts the
nodes on the canvas.

A plugin for [Nodra](https://github.com/arediss/Nodra).

## Install

Settings → Plugins (drop the `plugin.zip` from the latest release), or install
it from the registry.

## Build

```sh
npm i && npm run build
```

This produces a self-contained `dist/` and a `plugin.zip` (manifest at the
archive root). The host provides `react`, `@xyflow/react`, and `@iconify/react`
as shared singletons at runtime, so they are marked external and never bundled;
`nanoid` and other runtime helpers are inlined.

## License

MIT — see [LICENSE](./LICENSE).
