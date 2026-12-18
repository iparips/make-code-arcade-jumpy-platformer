# Building And Installing

How to build Jumpy Platformer from this checkout, play it in a browser, and copy it onto a handheld device. Every step uses pxt, the MakeCode command-line tool.

## Prerequisites

- Node.js 22, the version the release workflow uses.
- pxt, installed once with npm:

```bash
npm install -g pxt
```

## Setup

Run once per checkout, from the repo root. The first command downloads the Arcade compiler and libraries into node_modules; the second fetches the libraries pxt.json lists into pxt_modules.

```bash
pxt target arcade
pxt install
```

## Run In A Browser

The game runs in a browser three ways. All three load the MakeCode simulator from makecode.com, so they need an internet connection.

| Way               | Runs                                     | Use it for                          |
|-------------------|------------------------------------------|-------------------------------------|
| pxt serve         | The working tree, in a local editor      | Checking a change while editing     |
| Local static page | assets/js/binary.js, the committed build | Checking the page before publishing |
| GitHub Pages      | assets/js/binary.js on master            | Sharing a link to play              |

### Local Editor

```bash
pxt serve
```

It starts the MakeCode editor and simulator on localhost and opens it in a browser. The simulator runs the code as it is in the checkout.

### Static Page

The Pages site is a page that loads a compiled game, assets/js/binary.js, into the simulator. To refresh that build from the current code:

```bash
pxt build
cp built/debug/binary.js assets/js/binary.js
```

To play it locally, serve the assets folder and open the page it prints:

```bash
cd assets
python3 -m http.server 8000
```

Then open http://localhost:8000/index.html. Use assets/index.html, not the root index.html: the root one holds Jekyll tags that only GitHub Pages fills in.

### GitHub Pages

With Pages turned on for the repo, GitHub serves the root index.html at https://iparips.github.io/jumpy-platformer/. It plays whichever assets/js/binary.js is committed, so commit a fresh build to publish a change.

## Build For A Device

A device build compiles the game to firmware for one chip and writes built/binary.uf2. It compiles on MakeCode's servers by default, so no local ARM toolchain is needed.

```bash
pxt clean
pxt install --hw samd51
pxt build --hw samd51
```

For the Kitronik ARCADE Max, `make build-arcade-max` runs these three commands. For another device, swap samd51 for the flag that matches its chip.

| Flag      | Chip      | Example devices                                |
|-----------|-----------|------------------------------------------------|
| samd51    | SAMD51    | Kitronik ARCADE Max, Adafruit PyGamer, PyBadge |
| stm32f401 | STM32F401 | Kittenbot Meowbit, other F4 Arcade boards      |
| rpi       | Pi Zero   | Raspberry Pi Zero kits                         |

Run `pxt clean` between builds for different chips, or files from the previous chip leak into the next build.

## Install On A Device

1. Connect the device with a USB cable that carries data, not only power.
2. Put it in bootloader mode, usually by double-pressing reset. It mounts as a USB drive, named like ARCADE-D5.
3. Run `make install`. It builds for the ARCADE Max, finds the mounted UF2 drive, and copies built/binary.uf2 onto it. The device reboots into the game.

Without make, copy built/binary.uf2 onto the drive by hand.

Load only .uf2 files built by MakeCode or the device's maker. Kitronik warns that other firmware can leave its devices unrecoverable.

If the screen or buttons misbehave, download from the web editor instead: open the project at arcade.makecode.com, choose Download, and pick the device by name. The editor then applies that board's exact configuration.

## Makefile Shortcuts

| Command               | Runs                                                       |
|-----------------------|------------------------------------------------------------|
| make build            | pxt build                                                  |
| make build-arcade-max | pxt clean, then install and build with --hw samd51         |
| make install          | make build-arcade-max, then copy the UF2 onto the device   |
| make deploy           | pxt deploy                                                 |
| make test             | pxt test                                                   |
| make                  | pxt deploy                                                 |

pxt deploy builds and copies the result onto a connected device in bootloader mode.

## Release Builds

Creating a GitHub release runs .github/workflows/makecode-release.yml. It builds the browser game and one .uf2 per chip (samd51, stm32f401, rpi), then attaches them to the release.

| Asset          | For                                      |
|----------------|------------------------------------------|
| binary-d51.uf2 | SAMD51 devices                           |
| binary-f4.uf2  | STM32F401 devices                        |
| binary-p0.uf2  | Raspberry Pi Zero                        |
| arcade.uf2     | All three joined, for any supported chip |

A chip's build step may fail without failing the workflow, so check that each asset is attached before relying on it.
