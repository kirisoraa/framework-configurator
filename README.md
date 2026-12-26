# Laptop color preview

Preview color combinations for the Framework Laptop 12, Laptop 13 and Laptop 16.

**[Open the site](https://kirisoraa.github.io/framework-configurator/)**

![Laptop 12, Laptop 13 and Laptop 16 in different colors](docs/preview.jpg)

This is an unofficial project. It is not affiliated with Framework.

## Try the site

1. Select **Laptop 12**, **Laptop 13** or **Laptop 16**.
2. Select a color for each part.
3. Drag the laptop to turn it.
4. Select a view or a light setting.
5. Turn on **Realistic** to see the laptop on a desk.

Select **Copy link** to share a configuration. Select **Save image** to download a picture. Select **Hide UI** to see only the laptop. Press Esc or select **Show UI** to bring the controls back.

**Realistic** shows the laptop on a desk indoors. Select **Studio** for daylight or **Night** for an evening with lamps. This mode works your graphics card hard. Older devices can slow down, and batteries drain faster. The image can look grainy while the laptop moves. The image becomes clearer when the laptop stops. The first start can take a few seconds.

The colors are estimates from photos. Screen settings and light can change how colors appear. Check part compatibility before you buy a part.

## Laptop 12

Select one color for the whole case, or a different color for each part. Select **Tent**, **Stand** or **Tablet** to fold the lid over.

The CAD has no keycaps. This project adds caps that fit the openings in the CAD. The key labels, headphone jack and screen border are estimates from photos.

All three laptops use the same expansion cards. The shells and openings come from the Laptop 16 CAD. The sockets and boards inside are modeled after photos.

## Laptop 16

The Laptop 16 has six expansion card slots. You can also select input modules, a touchpad and an expansion bay.

The page limits the layout to combinations listed by Framework. The Graphics Module uses CAD for the Radeon RX 7700S model. It does not show the RTX 5070 model.

The one-piece touchpad, LED matrix, key labels and port interiors use estimated shapes. The parts behind the Smoke Gray bezel are also estimates.

## Support the project

This project is free. You can [support me on Ko-fi](https://ko-fi.com/kirisora). The money goes to the developer of this page, not to Framework.

## Report a problem

[Open an issue](https://github.com/kirisoraa/framework-configurator/issues). Include your device, your browser and a screenshot. If a color or a part looks wrong, a photo of the real part helps.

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
- `python3 scripts/room.py` rebuilds the room and desk images. This requires NumPy and Pillow.
- `npm run model` rebuilds the models from the CAD files. This requires FreeCADCmd.

To test the offline ZIP, unzip it first. Then open `Open me.html` in a browser. A link copied from that file points to your local file. Use **Save image** to share a picture instead.

## Model and colors

Framework supplied the CAD for all three laptops. The page uses modified versions of those models.

The key labels, some internal parts and surface details are estimates. The Graphite parts use Laptop 13 geometry. The Laptop 13 Pro has a different body shape.

## License

The code uses the [MIT license](LICENSE). The laptop models use CC BY 4.0. The Framework logo and wordmark belong to Framework Computer Inc, and the MIT license does not cover them.

See [CREDITS.md](CREDITS.md) for all sources and licenses.
