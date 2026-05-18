import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const csv = readFileSync(
  join(root, 'im3_open_source_data_center_atlas_v2026.02.09.csv'),
  'utf-8'
);

const lines = csv.trim().split('\n');
const headers = lines[0].split(',');

const idx = (col) => headers.indexOf(col);

const features = lines.slice(1).flatMap((line) => {
  const values = line.split(',');
  const lon = parseFloat(values[idx('lon')]);
  const lat = parseFloat(values[idx('lat')]);

  if (isNaN(lon) || isNaN(lat)) return [];

  return [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [lon, lat] },
      properties: {
        name: values[idx('name')] || '',
        operator: values[idx('operator')] || '',
        state: values[idx('state')] || '',
        state_abb: values[idx('state_abb')] || '',
        county: values[idx('county')] || '',
        sqft: parseFloat(values[idx('sqft')]) || null
      }
    }
  ];
});

mkdirSync(join(root, 'static', 'data'), { recursive: true });
writeFileSync(
  join(root, 'static', 'data', 'datacenters.geojson'),
  JSON.stringify({ type: 'FeatureCollection', features })
);

console.log(`Converted ${features.length} data centres to GeoJSON`);
