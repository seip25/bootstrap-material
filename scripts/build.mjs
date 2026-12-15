// Build: src/ -> dist/ (normal + minified + source maps) and copy dist/ into docs/dist/
// so the GitHub Pages site (served from /docs) always uses the latest build.
import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import CleanCSS from 'clean-css';
import { minify } from 'terser';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
const docsDist = path.join(root, 'docs', 'dist');

const banner = `/*!
 * ${pkg.name} v${pkg.version} (${pkg.homepage})
 * Material Design theme layer for Bootstrap 5.3
 * Licensed under ${pkg.license}
 */
`;

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

// ---- CSS ----
const cssName = 'mdl-bootstrap';
const css = await readFile(path.join(src, `${cssName}.css`), 'utf8');
await writeFile(path.join(dist, `${cssName}.css`), banner + css);

const cssMin = new CleanCSS({ level: 1, sourceMap: true, rebaseTo: dist }).minify({
  [`${cssName}.css`]: { styles: css }
});
if (cssMin.errors.length) throw new Error(cssMin.errors.join('\n'));
await writeFile(
  path.join(dist, `${cssName}.min.css`),
  `${banner}${cssMin.styles}\n/*# sourceMappingURL=${cssName}.min.css.map */\n`
);
await writeFile(path.join(dist, `${cssName}.min.css.map`), cssMin.sourceMap.toString());

// ---- JS ----
const js = await readFile(path.join(src, `${cssName}.js`), 'utf8');
await writeFile(path.join(dist, `${cssName}.js`), banner + js);

const jsMin = await minify({ [`${cssName}.js`]: js }, {
  compress: true,
  mangle: true,
  format: { preamble: banner.trim() },
  sourceMap: { filename: `${cssName}.min.js`, url: `${cssName}.min.js.map` }
});
await writeFile(path.join(dist, `${cssName}.min.js`), jsMin.code + '\n');
await writeFile(path.join(dist, `${cssName}.min.js.map`), jsMin.map);

// ---- Copy into docs/ for GitHub Pages ----
await rm(docsDist, { recursive: true, force: true });
await cp(dist, docsDist, { recursive: true });

// ---- Keep pinned CDN versions in docs + README in sync with package.json ----
const versioned = ['README.md', 'docs/index.html'];
for (const rel of versioned) {
  const file = path.join(root, rel);
  const text = await readFile(file, 'utf8');
  const next = text
    .replace(/(@seip\/bootstrap-material@)\d+\.\d+\.\d+/g, `$1${pkg.version}`)
    .replace(/data-version>v\d+\.\d+\.\d+/g, `data-version>v${pkg.version}`);
  if (next !== text) await writeFile(file, next);
}

const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)} KB`;
console.log(`Built ${pkg.name}@${pkg.version}`);
console.log(`  dist/${cssName}.css      ${kb(css)}`);
console.log(`  dist/${cssName}.min.css  ${kb(cssMin.styles)}`);
console.log(`  dist/${cssName}.js       ${kb(js)}`);
console.log(`  dist/${cssName}.min.js   ${kb(jsMin.code)}`);
console.log('  copied dist/ -> docs/dist/');
