'use strict';
const fs = require('node:fs');
const model = fs.readFileSync('model.js','utf8');
if (model.toLowerCase().includes('</script')) throw Error('Unsafe closing tag');
const html = fs.readFileSync('index.html','utf8');
const start = html.indexOf('<script>');
const end = html.indexOf('</script>');
if(start<0 || end<start) throw Error('Missing model script');
fs.writeFileSync('index.html', html.slice(0,start)+"<script>\n'use strict';\n"+model+'\n'+html.slice(end));
