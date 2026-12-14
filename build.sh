set -e
export NODE_PATH=$PWD/output/playwright/node_modules
$NODE_PATH/.bin/esbuild app.js --bundle --minify --outfile=wash.js
python3 - <<'PY'
from pathlib import Path
import base64
js=Path('wash.js').read_text()
for src in ['room.jpg','hands.png','care.png','scenery.jpg']:
 mime='jpeg' if src.endswith('jpg') else 'png'
 js=js.replace('"'+src+'"','"data:image/'+mime+';base64,'+base64.b64encode(Path(src).read_bytes()).decode()+'"')
temp=Path('output/next.html')
temp.write_text(Path('index.html').read_text().replace('<script src="wash.js"></script>','<script>'+js+'</script>'))
temp.replace('极速洗车.html')
PY
