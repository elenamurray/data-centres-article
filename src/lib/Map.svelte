<script>
  import { onMount, onDestroy } from 'svelte';
  import mapboxgl from 'mapbox-gl';
  import 'mapbox-gl/dist/mapbox-gl.css';
  import { PUBLIC_MAPBOX_TOKEN } from '$env/static/public';
  import { steps } from '$lib/steps.js';

  export let currentStep = 0;

  let container;
  let map;
  let mapLoaded = false;
  let popup;

  const clusterColorScale = ['step', ['get', 'point_count'],
    '#b3cbff',
    10, '#6699ff',
    50, '#2e6fff',
    100, '#005DFF',
    300, '#003DB3'
  ];

  onMount(() => {
    mapboxgl.accessToken = PUBLIC_MAPBOX_TOKEN;

    map = new mapboxgl.Map({
      container,
      // Blank white canvas — all layers added manually
      style: {
        version: 8,
        glyphs: 'mapbox://fonts/mapbox/{fontstack}/{range}.pbf',
        sources: {},
        layers: [
          { id: 'background', type: 'background', paint: { 'background-color': '#ffffff' } }
        ]
      },
      center: [-98, 39],
      zoom: 4,
      pitch: 0,
      bearing: 0,
      interactive: true,
      attributionControl: false
    });

    // Keep hover events but disable all navigation
    map.dragPan.disable();
    map.scrollZoom.disable();
    map.doubleClickZoom.disable();
    map.dragRotate.disable();
    map.touchZoomRotate.disable();
    map.keyboard.disable();
    map.boxZoom.disable();

    map.addControl(new mapboxgl.AttributionControl(), 'bottom-left');

    map.on('load', async () => {
      // ── Data centre SDF icon ───────────────────────────────
      const iconImage = await new Promise((resolve, reject) =>
        map.loadImage('/icon.png', (err, img) => err ? reject(err) : resolve(img))
      );
      map.addImage('dc-icon', iconImage, { sdf: true });

      // ── Satellite (hidden by default, shown on satellite steps) ─
      map.addSource('satellite', {
        type: 'raster',
        url: 'mapbox://mapbox.satellite',
        tileSize: 256
      });

      map.addLayer({
        id: 'satellite',
        type: 'raster',
        source: 'satellite',
        layout: { visibility: 'none' },
        paint: { 'raster-opacity': 1 }
      });

      // ── US states ──────────────────────────────────────────
      map.addSource('us-states', {
        type: 'geojson',
        data: '/data/us-states.geojson'
      });

      map.addLayer({
        id: 'us-states-fill',
        type: 'fill',
        source: 'us-states',
        paint: { 'fill-color': '#f0f0ed', 'fill-opacity': 1 }
      });

      map.addLayer({
        id: 'us-states-border',
        type: 'line',
        source: 'us-states',
        paint: { 'line-color': '#c8c8c4', 'line-width': 0.7 }
      });

      // ── Data centres (unclustered — for projects step) ────
      map.addSource('datacenters-raw', {
        type: 'geojson',
        data: '/data/datacenters.geojson'
      });

      map.addLayer({
        id: 'dc-all-points',
        type: 'circle',
        source: 'datacenters-raw',
        layout: { visibility: 'none' },
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 2, 8, 3.5, 12, 6],
          'circle-color': '#6699ff',
          'circle-opacity': 0.3,
          'circle-stroke-width': 1,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.8
        }
      });

      // ── Data centres (clustered) ───────────────────────────
      map.addSource('datacenters', {
        type: 'geojson',
        data: '/data/datacenters.geojson',
        cluster: true,
        clusterMaxZoom: 8,
        clusterRadius: 45
      });

      // Cluster icons — size and colour scale with point count
      map.addLayer({
        id: 'dc-clusters',
        type: 'symbol',
        source: 'datacenters',
        filter: ['has', 'point_count'],
        layout: {
          'icon-image': 'dc-icon',
          'icon-size': ['step', ['get', 'point_count'], 0.24, 10, 0.38, 50, 0.52, 100, 0.71, 300, 0.94],
          'icon-allow-overlap': true,
          'icon-ignore-placement': true
        },
        paint: {
          'icon-color': clusterColorScale,
          'icon-opacity': 0.9
        }
      });

      // Count labels inside clusters
      map.addLayer({
        id: 'dc-cluster-count',
        type: 'symbol',
        source: 'datacenters',
        filter: ['has', 'point_count'],
        layout: {
          'text-field': ['get', 'point_count_abbreviated'],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 11
        },
        paint: { 'text-color': '#ffffff' }
      });

      // Individual (unclustered) icons
      map.addLayer({
        id: 'dc-unclustered',
        type: 'symbol',
        source: 'datacenters',
        filter: ['!', ['has', 'point_count']],
        layout: {
          'icon-image': 'dc-icon',
          'icon-size': ['interpolate', ['linear'], ['zoom'], 3, 0.12, 8, 0.20, 12, 0.32],
          'icon-allow-overlap': true,
          'icon-ignore-placement': true
        },
        paint: {
          'icon-color': '#b3cbff',
          'icon-opacity': 0.6,
          'icon-halo-color': 'rgba(0,0,0,0)',
          'icon-halo-width': 0
        }
      });

      // Virginia unclustered points — highlighted in accent colour
      map.addLayer({
        id: 'dc-virginia',
        type: 'circle',
        source: 'datacenters',
        filter: ['all', ['!', ['has', 'point_count']], ['==', ['get', 'state_abb'], 'VA']],
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 3, 8, 5, 12, 9, 15, 14],
          'circle-color': '#005DFF',
          'circle-opacity': 0,
          'circle-stroke-width': 0,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.8
        }
      });

      // ── State labels ───────────────────────────────────────
      map.addLayer({
        id: 'state-labels',
        type: 'symbol',
        source: 'us-states',
        layout: {
          'text-field': ['match', ['get', 'name'],
            'Alabama','AL', 'Arizona','AZ', 'Arkansas','AR', 'California','CA',
            'Colorado','CO', 'Connecticut','CT', 'Delaware','DE',
            'District of Columbia','DC', 'Florida','FL', 'Georgia','GA',
            'Idaho','ID', 'Illinois','IL', 'Indiana','IN', 'Iowa','IA',
            'Kansas','KS', 'Kentucky','KY', 'Louisiana','LA', 'Maine','ME',
            'Maryland','MD', 'Massachusetts','MA', 'Michigan','MI',
            'Minnesota','MN', 'Mississippi','MS', 'Missouri','MO',
            'Montana','MT', 'Nebraska','NE', 'Nevada','NV',
            'New Hampshire','NH', 'New Jersey','NJ', 'New Mexico','NM',
            'New York','NY', 'North Carolina','NC', 'North Dakota','ND',
            'Ohio','OH', 'Oklahoma','OK', 'Oregon','OR', 'Pennsylvania','PA',
            'Rhode Island','RI', 'South Carolina','SC', 'South Dakota','SD',
            'Tennessee','TN', 'Texas','TX', 'Utah','UT', 'Vermont','VT',
            'Virginia','VA', 'Washington','WA', 'West Virginia','WV',
            'Wisconsin','WI', 'Wyoming','WY',
            ''
          ],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 3, 9, 6, 12, 10, 14],
          'text-anchor': 'center',
          'text-allow-overlap': false
        },
        paint: {
          'text-color': '#888888',
          'text-halo-color': '#ffffff',
          'text-halo-width': 1.5
        }
      });

      // ── Blocked / Delayed projects overlay ────────────────
      map.addSource('dc-projects', {
        type: 'geojson',
        data: '/data/dc-projects.geojson'
      });

      const projectRadius = ['interpolate', ['linear'],
        ['coalesce', ['get', 'value_b'], 0.1],
        0.04, 6, 1, 13, 5, 20, 25, 30
      ];

      map.addLayer({
        id: 'projects-blocked',
        type: 'circle',
        source: 'dc-projects',
        filter: ['==', ['get', 'status'], 'Blocked'],
        layout: { visibility: 'none' },
        paint: {
          'circle-radius': projectRadius,
          'circle-color': ['interpolate', ['linear'],
            ['coalesce', ['get', 'value_b'], 0.1],
            0.04, '#FF8A7A', 14, '#F44D3E'
          ],
          'circle-opacity': ['interpolate', ['linear'],
            ['coalesce', ['get', 'value_b'], 0.1],
            0.04, 0.9, 5, 0.7, 25, 0.55
          ],
          'circle-stroke-width': 1,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.5
        }
      });

      map.addLayer({
        id: 'projects-delayed',
        type: 'circle',
        source: 'dc-projects',
        filter: ['==', ['get', 'status'], 'Delayed'],
        layout: { visibility: 'none' },
        paint: {
          'circle-radius': projectRadius,
          'circle-color': ['interpolate', ['linear'],
            ['coalesce', ['get', 'value_b'], 0.1],
            0.04, '#FFAA66', 24.7, '#D4720A'
          ],
          'circle-opacity': ['interpolate', ['linear'],
            ['coalesce', ['get', 'value_b'], 0.1],
            0.04, 0.9, 5, 0.7, 25, 0.55
          ],
          'circle-stroke-width': 1,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.5
        }
      });

      // ── Virginia city landmarks ────────────────────────────
      map.addSource('va-cities', {
        type: 'geojson',
        data: '/data/va-cities.geojson'
      });

      // Tier 1 — major Virginia cities (virginia-zoom + data-centre-alley)
      map.addLayer({
        id: 'city-dots-major',
        type: 'circle',
        source: 'va-cities',
        filter: ['==', ['get', 'tier'], 1],
        layout: { visibility: 'none' },
        paint: {
          'circle-radius': 4,
          'circle-color': '#1a1a2e',
          'circle-opacity': 0.75,
          'circle-stroke-width': 1.5,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.9
        }
      });

      map.addLayer({
        id: 'city-labels-major',
        type: 'symbol',
        source: 'va-cities',
        filter: ['==', ['get', 'tier'], 1],
        layout: {
          visibility: 'none',
          'text-field': ['get', 'name'],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 11,
          'text-anchor': 'left',
          'text-offset': [0.7, 0],
          'text-allow-overlap': false
        },
        paint: {
          'text-color': '#1a1a2e',
          'text-halo-color': '#ffffff',
          'text-halo-width': 1.5
        }
      });

      // Tier 2 — local Northern VA landmarks (data-centre-alley only)
      map.addLayer({
        id: 'city-dots-local',
        type: 'circle',
        source: 'va-cities',
        filter: ['==', ['get', 'tier'], 2],
        layout: { visibility: 'none' },
        paint: {
          'circle-radius': 3.5,
          'circle-color': '#1a1a2e',
          'circle-opacity': 0.7,
          'circle-stroke-width': 1.5,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.9
        }
      });

      map.addLayer({
        id: 'city-labels-local',
        type: 'symbol',
        source: 'va-cities',
        filter: ['==', ['get', 'tier'], 2],
        layout: {
          visibility: 'none',
          'text-field': ['get', 'name'],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 10,
          'text-anchor': 'left',
          'text-offset': [0.6, 0],
          'text-allow-overlap': false
        },
        paint: {
          'text-color': '#1a1a2e',
          'text-halo-color': '#ffffff',
          'text-halo-width': 1.5
        }
      });

      // ── Hover popups ──────────────────────────────────────
      popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false,
        offset: 8
      });

      const formatValue = (b) => {
        if (!b) return 'Value unknown';
        return b >= 1 ? `$${b.toFixed(1)}B` : `$${(b * 1000).toFixed(0)}M`;
      };

      // Cluster hover — steps 1 & 2
      map.on('mousemove', 'dc-clusters', (e) => {
        const id = steps[currentStep]?.id;
        if (id !== 'us-overview' && id !== 'virginia-zoom') return;
        map.getCanvas().style.cursor = 'pointer';
        const count = e.features[0].properties.point_count.toLocaleString();
        popup.setLngLat(e.lngLat)
          .setHTML(`<span class="popup-count">${count}</span> data centres`)
          .addTo(map);
      });
      map.on('mouseleave', 'dc-clusters', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
      });

      // Individual point hover — step 2 only
      map.on('mousemove', 'dc-unclustered', (e) => {
        if (steps[currentStep]?.id !== 'virginia-zoom') return;
        map.getCanvas().style.cursor = 'pointer';
        popup.setLngLat(e.lngLat)
          .setHTML(`<span class="popup-count">1</span> data centre`)
          .addTo(map);
      });
      map.on('mouseleave', 'dc-unclustered', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
      });

      // Project circle hover — steps 6 & 7
      ['projects-blocked', 'projects-delayed'].forEach(layer => {
        map.on('mousemove', layer, (e) => {
          const id = steps[currentStep]?.id;
          if (id !== 'us-projects' && id !== 'us-return') return;
          map.getCanvas().style.cursor = 'pointer';
          const p = e.features[0].properties;
          popup.setLngLat(e.lngLat)
            .setHTML(`<strong>${p.name}</strong><br><span>${formatValue(p.value_b)} · ${p.status}</span>`)
            .addTo(map);
        });
        map.on('mouseleave', layer, () => {
          map.getCanvas().style.cursor = '';
          popup.remove();
        });
      });

      mapLoaded = true;
      updateClusterSizes();
      goToStep(currentStep);
    });
  });

  $: if (mapLoaded) goToStep(currentStep);

  function clusterRadiusExpr() {
    const s = Math.max(0.55, Math.min(1, window.innerWidth / 1440));
    return ['step', ['get', 'point_count'],
      0.24 * s, 10, 0.38 * s, 50, 0.52 * s, 100, 0.71 * s, 300, 0.94 * s
    ];
  }

  function projectRadiusExpr() {
    const s = Math.max(0.55, Math.min(1, window.innerWidth / 1440));
    return ['interpolate', ['linear'],
      ['coalesce', ['get', 'value_b'], 0.1],
      0.04, 6 * s, 1, 13 * s, 5, 20 * s, 25, 30 * s
    ];
  }

  function updateClusterSizes() {
    if (!map || !mapLoaded) return;
    map.setLayoutProperty('dc-clusters',      'icon-size',      clusterRadiusExpr());
    map.setPaintProperty('projects-blocked',  'circle-radius',  projectRadiusExpr());
    map.setPaintProperty('projects-delayed',  'circle-radius',  projectRadiusExpr());
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', updateClusterSizes);
  }

  const US_BOUNDS = [[-125, 24], [-66, 50]];

  function goToStep(index) {
    const step = steps[index];
    if (!step || !map) return;
    popup?.remove();
    map.getCanvas().style.cursor = '';

    if (step.id === 'us-overview' || step.id === 'us-projects') {
      map.fitBounds(US_BOUNDS, {
        padding: 40,
        pitch: 0,
        bearing: 0,
        duration: 2200,
        essential: true
      });
    } else {
      map.flyTo({
        center: step.map.center,
        zoom: step.map.zoom,
        pitch: step.map.pitch,
        bearing: step.map.bearing,
        duration: 2200,
        essential: true
      });
    }

    const satellite = step.satellite === true;
    const projects = step.id === 'us-projects' || step.id === 'us-return';
    const vis = v => satellite ? 'none' : v;
    map.setLayoutProperty('satellite',        'visibility', satellite ? 'visible' : 'none');
    map.setLayoutProperty('us-states-fill',   'visibility', vis('visible'));
    map.setLayoutProperty('us-states-border', 'visibility', vis('visible'));
    map.setLayoutProperty('state-labels',     'visibility', vis('visible'));
    const showPoints = !satellite && (projects || step.id === 'data-centre-alley');
    map.setLayoutProperty('dc-all-points',    'visibility', showPoints ? 'visible' : 'none');
    map.setLayoutProperty('dc-clusters',      'visibility', (satellite || projects) ? 'none' : 'visible');
    map.setLayoutProperty('dc-cluster-count', 'visibility', (satellite || projects) ? 'none' : 'visible');
    map.setLayoutProperty('dc-unclustered',   'visibility', (satellite || projects || step.id === 'data-centre-alley') ? 'none' : 'visible');
    map.setLayoutProperty('dc-virginia',      'visibility', vis('visible'));

    const showProjects = !satellite && (step.id === 'us-projects' || step.id === 'us-return');
    map.setLayoutProperty('projects-blocked', 'visibility', showProjects ? 'visible' : 'none');
    map.setLayoutProperty('projects-delayed', 'visibility', showProjects ? 'visible' : 'none');

    const showMajorCities = !satellite && (step.id === 'virginia-zoom' || step.id === 'data-centre-alley');
    const showLocalCities = !satellite && step.id === 'data-centre-alley';
    map.setLayoutProperty('city-dots-major',   'visibility', showMajorCities ? 'visible' : 'none');
    map.setLayoutProperty('city-labels-major', 'visibility', showMajorCities ? 'visible' : 'none');
    map.setLayoutProperty('city-dots-local',   'visibility', showLocalCities ? 'visible' : 'none');
    map.setLayoutProperty('city-labels-local', 'visibility', showLocalCities ? 'visible' : 'none');

    map.setPaintProperty('dc-clusters', 'icon-color',   clusterColorScale);
    map.setPaintProperty('dc-clusters', 'icon-opacity', 0.9);

    map.setPaintProperty('dc-unclustered', 'icon-color',      '#b3cbff');
    map.setPaintProperty('dc-unclustered', 'icon-opacity',    0.6);
    map.setPaintProperty('dc-unclustered', 'icon-halo-color', 'rgba(0,0,0,0)');
    map.setPaintProperty('dc-unclustered', 'icon-halo-width', 0);

    if (step.id === 'data-centre-alley') {
      map.setPaintProperty('dc-all-points', 'circle-color',        '#6699ff');
      map.setPaintProperty('dc-all-points', 'circle-opacity',      0.85);
      map.setPaintProperty('dc-all-points', 'circle-radius',       ['interpolate', ['linear'], ['zoom'], 8, 5, 12, 8]);
      map.setPaintProperty('dc-all-points', 'circle-stroke-width', 1.5);
      map.setPaintProperty('dc-all-points', 'circle-stroke-color', '#ffffff');
    } else {
      map.setPaintProperty('dc-all-points', 'circle-color',        '#6699ff');
      map.setPaintProperty('dc-all-points', 'circle-opacity',      0.3);
      map.setPaintProperty('dc-all-points', 'circle-radius',       ['interpolate', ['linear'], ['zoom'], 3, 4, 8, 7, 12, 12]);
      map.setPaintProperty('dc-all-points', 'circle-stroke-width', 1);
      map.setPaintProperty('dc-all-points', 'circle-stroke-color', '#ffffff');
    }
  }

  onDestroy(() => {
    map?.remove();
    window.removeEventListener('resize', updateClusterSizes);
  });
</script>

<div bind:this={container} class="map-container"></div>

<style>
  .map-container {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  :global(.mapboxgl-popup-content) {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.75rem;
    color: #1a1a2e;
    padding: 0.5rem 0.75rem;
    border-radius: 3px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    line-height: 1.5;
  }

  :global(.mapboxgl-popup-content strong) {
    display: block;
    font-size: 0.78rem;
    margin-bottom: 0.1rem;
  }

  :global(.mapboxgl-popup-content span) {
    color: #666;
  }

  :global(.popup-count) {
    font-weight: 700;
    color: #005DFF;
  }

  :global(.mapboxgl-popup-tip) {
    display: none;
  }
</style>
