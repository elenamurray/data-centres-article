# Are Data Centres Driving Up Your Electricity Bill?

**Hertie School: Data Journalism — Final Project**
By Elena Murray · May 2026

Live site: https://data-journalism-26.github.io/final-project-elena_m_final/

---

## About

An interactive data journalism piece examining whether the rapid expansion of data centres in Virginia is driving up electricity prices for residents.

The project combines scrollytelling maps and interactive line charts to explore the relationship between data centre growth and wholesale electricity prices.

---

## Built with

- [SvelteKit](https://kit.svelte.dev/) + [Vite](https://vitejs.dev/)
- [MapLibre GL JS](https://maplibre.org/) — interactive map
- [D3](https://d3js.org/) (d3-scale, d3-shape) — charts
- [Scrollama](https://github.com/russellsamora/scrollama) — scrollytelling
- Python / Jupyter notebooks — data analysis

---

## Data sources

- **IM3 Open Source Data Center Atlas** — operational and planned data centre locations across the United States
- **Data Center Watch** — data centre project delays, cancellations, and community opposition tracking
- **PJM Interconnection** — locational marginal pricing (LMP) data by pricing node (pnode), 2015–2025
- **U.S. Census Bureau (ACS 5-Year Estimates)** — demographic and geographic data
- **U.S. Energy Information Administration (EIA)** — retail electricity prices by state and customer sector
- **OurGridFuture / Oak Ridge National Laboratory** — electricity substation location data

---

## Project structure

```
src/
  lib/          # Svelte components
  routes/       # SvelteKit pages
static/data/    # Processed data files (GeoJSON, JSON, CSV)
analysis/       # Jupyter notebooks and raw data
```

---

## Running locally

```bash
npm install
npm run dev
```

To deploy:

```bash
npm run deploy
```
