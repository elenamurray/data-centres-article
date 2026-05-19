import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const EXCLUDE = new Set(['Alaska', 'Hawaii', 'Puerto Rico']);

const res = await fetch('https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json');
const data = await res.json();

const continental = {
  type: 'FeatureCollection',
  features: data.features.filter(f => {
    const name = f.properties.name || f.properties.NAME || f.properties.NAME_1 || '';
    return !EXCLUDE.has(name);
  })
};

mkdirSync(join(root, 'static', 'data'), { recursive: true });
writeFileSync(
  join(root, 'static', 'data', 'us-states.geojson'),
  JSON.stringify(continental)
);

console.log(`Generated ${continental.features.length} continental US states`);
