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
