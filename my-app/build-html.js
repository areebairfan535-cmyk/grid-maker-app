// Reads ../index.html and writes htmlContent.js exporting it as a safe JS string.
// Run this whenever you change index.html:  node build-html.js   (or: npm run sync-html)
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'index.html');
const out = path.join(__dirname, 'htmlContent.js');

const html = fs.readFileSync(src, 'utf8');
const js = '// AUTO-GENERATED from ../index.html by build-html.js — do not edit by hand.\n'
  + 'export const HTML = ' + JSON.stringify(html) + ';\n';

fs.writeFileSync(out, js, 'utf8');
console.log('OK: htmlContent.js updated (' + html.length + ' chars from index.html)');
