export NODE_PATH=$PWD/output/playwright/node_modules
$NODE_PATH/.bin/esbuild app.js --bundle --minify --outfile=wash.js
