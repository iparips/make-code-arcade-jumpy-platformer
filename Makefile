all: deploy

build:
	pxt build

deploy:
	pxt deploy

test:
	pxt test

build-arcade-max:
	pxt clean
	pxt install --hw samd51
	pxt build --hw samd51

# Copy the game onto an ARCADE Max in bootloader mode (any mounted UF2 drive).
install: build-arcade-max
	@drive=$$(dirname "$$(ls /Volumes/*/INFO_UF2.TXT 2>/dev/null | head -1)"); \
	if [ "$$drive" = "." ]; then \
		echo "No device found. Plug in the ARCADE Max and double-press reset."; exit 1; \
	fi; \
	echo "Copying built/binary.uf2 to $$drive"; \
	cp built/binary.uf2 "$$drive/"

.PHONY: all build build-arcade-max deploy install test
