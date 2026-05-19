export const ssr = false;

import { base } from '$app/paths';

export async function load({ fetch }) {
  const [priceRes, didRes] = await Promise.all([
    fetch(`${base}/data/va_us_residential_prices.json`),
    fetch(`${base}/data/va_did_avg_lmp.json`),
  ]);
  const [priceData, didData] = await Promise.all([priceRes.json(), didRes.json()]);
  return { priceData, didData };
}
