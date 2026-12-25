# Laptop color preview

Preview color combinations for the Framework Laptop 13 and Laptop 16.

This is an unofficial project. It is not affiliated with Framework.

## Try the site

1. Select **Laptop 13** or **Laptop 16**.
2. Select a color for each part.
3. Drag the laptop to turn it.
4. Select a view or a light setting.

Select **Copy link** to share a configuration. Select **Save image** to download a picture.

**Field** shows the laptop on a table. The image can look grainy while the laptop moves. The image becomes clearer when the laptop stops. Field can take a few seconds to load.

The colors are estimates from photos. Screen settings and light can change how colors appear. Check part compatibility before you buy a part.

## Laptop 16

The Laptop 16 has six expansion card slots. You can also select input modules, a touchpad and an expansion bay.

The page limits the layout to combinations listed by Framework. The Graphics Module uses CAD for the Radeon RX 7700S model. It does not show the RTX 5070 model.

The one-piece touchpad, LED matrix, key labels and port interiors use estimated shapes. The parts behind the Smoke Gray bezel are also estimates.

## Run the project

Requirements: Node.js and npm. The tests use `/usr/bin/chromium`.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4173/` in a browser.

- `npm run build` builds the static site in `dist/`.
- `npm test` runs the browser tests.
- `npm run package` creates an offline ZIP in `release/`.
- `npm run test:package` tests the offline ZIP.
- `npm run model` rebuilds both models from the CAD files. This requires FreeCADCmd.

To test the offline ZIP, unzip it first. Then open `Open me.html` in a browser. A link copied from that file points to your local file. Use **Save image** to share a picture instead.

## Model and colors

Framework supplied the CAD for both laptops. The page uses modified versions of those models.

The key labels, some internal parts and surface details are estimates. The Graphite parts use Laptop 13 geometry. The Laptop 13 Pro has a different body shape.

See `CREDITS.md` for sources and licenses.
