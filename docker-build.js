#!/usr/bin/env node
/**
 * Reproduce el build de producción dentro de un contenedor Linux limpio y
 * extrae el resultado a ./out-docker en el host.
 *
 *   npm run build:docker
 *
 * No usa `docker build --output` (requiere BuildKit, falla con el builder
 * clásico con "unknown flag: --output") ni bind mounts (los volúmenes rompen
 * `npm run clean`, que hace `rm -rf out`, y además Git Bash mangea las rutas
 * de Windows). Solo `docker build` + `docker cp`, que funcionan en cualquier
 * Docker y en cmd, PowerShell o Bash.
 */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const IMAGE = 'talpa-web-build';
const CONTAINER = 'talpa-web-build-out';
const DEST = path.join(__dirname, 'out-docker');

function docker(args, { check = true, quiet = false } = {}) {
  const result = spawnSync('docker', args, {
    stdio: quiet ? 'pipe' : 'inherit',
    shell: false,
  });

  if (result.error) {
    if (result.error.code === 'ENOENT') {
      console.error('\n❌ No se encuentra el comando `docker`.');
      console.error('   Instala Docker Desktop y asegúrate de que está arrancado.');
      process.exit(1);
    }
    throw result.error;
  }

  if (check && result.status !== 0) {
    console.error(`\n❌ Falló: docker ${args.join(' ')}`);
    if (quiet && result.stderr) process.stderr.write(result.stderr);
    process.exit(result.status ?? 1);
  }

  return result;
}

// El contenedor auxiliar puede haber quedado de una ejecución interrumpida.
function removeStaleContainer() {
  docker(['rm', '-f', CONTAINER], { check: false, quiet: true });
}

console.log('🐳 Comprobando que el demonio de Docker responde...');
docker(['info'], { quiet: true });

console.log(`\n🏗️  Construyendo la imagen "${IMAGE}"...\n`);
docker(['build', '-t', IMAGE, '.']);

removeStaleContainer();

console.log('\n📦 Extrayendo los artefactos del contenedor...');
docker(['create', '--name', CONTAINER, IMAGE], { quiet: true });

try {
  fs.rmSync(DEST, { recursive: true, force: true });

  // `docker cp <c>:/app/out/.` copia el CONTENIDO de out/ (incluidos los
  // ficheros ocultos como .htaccess) en DEST, no la carpeta out/ dentro.
  fs.mkdirSync(DEST, { recursive: true });
  docker(['cp', `${CONTAINER}:/app/out/.`, DEST]);
  docker(['cp', `${CONTAINER}:/app/DEPLOYMENT_INSTRUCTIONS.txt`, DEST]);
} finally {
  removeStaleContainer();
}

// Verificación mínima: si falta algo de esto, el build no sirve para Plesk.
const required = ['index.html', '_next', '.htaccess', 'web.config'];
const missing = required.filter((f) => !fs.existsSync(path.join(DEST, f)));

if (missing.length > 0) {
  console.error(`\n❌ Faltan artefactos en out-docker/: ${missing.join(', ')}`);
  process.exit(1);
}

console.log('\n✅ Build verificada en Docker.');
console.log('   Resultado en: out-docker/');
console.log('   Ese contenido es exactamente lo que se sube a httpdocs en Plesk.');
