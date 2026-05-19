# Are Data Centres Driving Up Your Electricity Bill?

**Hertie School: Data Journalism — Final Project**
By Elena Murray · May 2026

Live site: https://data-journalism-26.github.io/final-project-elena_m_final/

---

## About

An interactive data journalism piece examining whether the rapid expansion of data centres in Virginia is driving up electricity prices for residents.

The project combines scrollytelling maps, interactive line charts, and a difference-in-differences panel analysis to explore the relationship between data centre growth and wholesale electricity prices at the census tract level.

---

## Built with

- [SvelteKit](https://kit.svelte.dev/) + [Vite](https://vitejs.dev/)
- [MapLibre GL JS](https://maplibre.org/) — interactive map
- [D3](https://d3js.org/) (d3-scale, d3-shape) — charts
- [Scrollama](https://github.com/russellsamora/scrollama) — scrollytelling
- Python / Jupyter notebooks — data analysis

---

## Data sources

- **PJM Interconnection** — locational marginal pricing (LMP) data by pnode, 2015–2025
- **U.S. Energy Information Administration** — retail electricity prices by state, annual
- **U.S. Census Bureau** — census tract geographies
- **IM3 Open Source Data Center Atlas** — data centre locations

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
