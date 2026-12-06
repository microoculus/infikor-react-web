import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const exportDistDir = path.join(rootDir, '.next-export');
const stashDir = path.join(rootDir, '.static-export-stash');

const targetsToStash = [
  { src: path.join(rootDir, 'src', 'app', 'api'), dest: path.join(stashDir, 'api') },
  { src: path.join(rootDir, 'src', 'middleware.ts'), dest: path.join(stashDir, 'middleware.ts') },
  {
    src: path.join(rootDir, 'scripts', 'test-api-diagnostics.ts'),
    dest: path.join(stashDir, 'test-api-diagnostics.ts'),
  },
  {
    src: path.join(rootDir, 'scripts', 'test-production-readiness.ts'),
    dest: path.join(stashDir, 'test-production-readiness.ts'),
  },
];

function ensureCleanDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function stashServerOnlyRoutes() {
  ensureCleanDir(stashDir);
  fs.mkdirSync(stashDir, { recursive: true });
  for (const item of targetsToStash) {
    if (fs.existsSync(item.src)) {
      fs.renameSync(item.src, item.dest);
    }
  }
}

function restoreServerOnlyRoutes() {
  for (const item of targetsToStash) {
    if (fs.existsSync(item.dest) && !fs.existsSync(item.src)) {
      fs.renameSync(item.dest, item.src);
    }
  }
  ensureCleanDir(stashDir);
}

function writeApacheHtaccess() {
  const htaccess = `# INFIKOR Static Hosting Rules (Apache)
Options -Indexes
DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Redirect root "/" to "/en/"
  RewriteRule ^$ /en/ [R=302,L]
</IfModule>

ErrorDocument 404 /404.html

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "DENY"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
`;
  fs.writeFileSync(path.join(outDir, '.htaccess'), htaccess, 'utf8');
}

try {
  ensureCleanDir(outDir);
  ensureCleanDir(exportDistDir);
  stashServerOnlyRoutes();

  console.log('Building static export into ./out ...');
  execSync('npx next build', {
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: 'true',
    },
  });

  // Next.js writes static export directly into distDir ('.next-export') when distDir is customized
  if (fs.existsSync(exportDistDir) && !fs.existsSync(outDir)) {
    fs.renameSync(exportDistDir, outDir);
  }

  writeApacheHtaccess();
  ensureCleanDir(exportDistDir);
  console.log('Static export ready in ./out');
} finally {
  restoreServerOnlyRoutes();
}
