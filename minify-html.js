const fs = require('fs');
const path = require('path');
const { minify } = require('html-minifier-terser');

const OUT_DIR = './out';

// Opciones conservadoras: Next.js ya minifica el JS/CSS de los bundles.
// Aquí solo compactamos el HTML exportado y el CSS inline, sin tocar
// los scripts de hidratación de Next (minifyJS: false) ni el JSON de
// __NEXT_DATA__, para no romper el render del export estático.
const MINIFY_OPTIONS = {
  collapseWhitespace: true,
  conservativeCollapse: false,
  removeComments: true,
  removeRedundantAttributes: true,
  removeEmptyAttributes: true,
  collapseBooleanAttributes: true,
  minifyCSS: true,
  minifyJS: false,
  keepClosingSlash: true,
  // No quitar comillas de atributos: el static export y fix-paths.js
  // dependen de rutas entre comillas.
  removeAttributeQuotes: false,
};

function collectHtmlFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      collectHtmlFiles(full, acc);
    } else if (entry.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

async function run() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error('❌ No existe el directorio "out". Ejecuta "next build" primero.');
    process.exit(1);
  }

  console.log('🗜️  Minificando HTML en out/ ...');
  const files = collectHtmlFiles(OUT_DIR);

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const original = fs.readFileSync(file, 'utf8');
    let minified;
    try {
      minified = await minify(original, MINIFY_OPTIONS);
    } catch (err) {
      console.error(`⚠️  No se pudo minificar ${file}: ${err.message}`);
      continue;
    }
    fs.writeFileSync(file, minified);

    const before = Buffer.byteLength(original, 'utf8');
    const after = Buffer.byteLength(minified, 'utf8');
    totalBefore += before;
    totalAfter += after;
  }

  const savedKb = ((totalBefore - totalAfter) / 1024).toFixed(1);
  const pct = totalBefore > 0
    ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)
    : '0.0';

  console.log(`✅ HTML minificado: ${files.length} archivos, ${savedKb} KB ahorrados (${pct}%).`);
}

run();
