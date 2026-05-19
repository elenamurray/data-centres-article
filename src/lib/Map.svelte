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

  const clusterColorScale = ['step', ['get', 'point_count'],
    '#b3cbff',
    10, '#6699ff',
    50, '#2e6fff',
    100, '#005DFF'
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
      interactive: false,
      attributionControl: false
    });

    map.addControl(new mapboxgl.AttributionControl(), 'bottom-left');

    map.on('load', () => {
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

      // ── Data centres (clustered) ───────────────────────────
      map.addSource('datacenters', {
        type: 'geojson',
        data: '/data/datacenters.geojson',
        cluster: true,
        clusterMaxZoom: 8,
        clusterRadius: 45
      });

      // Cluster circles — size and colour scale with point count
      map.addLayer({
        id: 'dc-clusters',
        type: 'circle',
        source: 'datacenters',
        filter: ['has', 'point_count'],
        paint: {
          'circle-radius': ['step', ['get', 'point_count'], 10, 10, 16, 50, 22, 100, 30],
          'circle-color': ['step', ['get', 'point_count'],
            '#b3cbff',
            10, '#6699ff',
            50, '#2e6fff',
            100, '#005DFF'
          ],
          'circle-opacity': 0.8,
          'circle-stroke-width': 1,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.4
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

      // Individual (unclustered) points
      map.addLayer({
        id: 'dc-unclustered',
        type: 'circle',
        source: 'datacenters',
        filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 2, 8, 4, 12, 6],
          'circle-color': '#b3cbff',
          'circle-opacity': 0.6,
          'circle-stroke-width': 1,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-opacity': 0.8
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

      mapLoaded = true;
      goToStep(currentStep);
    });
  });

  $: if (mapLoaded) goToStep(currentStep);

  const US_BOUNDS = [[-125, 24], [-66, 50]];

  function goToStep(index) {
    const step = steps[index];
    if (!step || !map) return;

    if (step.id === 'us-overview' || step.id === 'us-return') {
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
    const vis = v => satellite ? 'none' : v;
    map.setLayoutProperty('satellite',        'visibility', satellite ? 'visible' : 'none');
    map.setLayoutProperty('us-states-fill',   'visibility', vis('visible'));
    map.setLayoutProperty('us-states-border', 'visibility', vis('visible'));
    map.setLayoutProperty('state-labels',     'visibility', vis('visible'));
    map.setLayoutProperty('dc-clusters',      'visibility', vis('visible'));
    map.setLayoutProperty('dc-cluster-count', 'visibility', vis('visible'));
    map.setLayoutProperty('dc-unclustered',   'visibility', vis('visible'));
    map.setLayoutProperty('dc-virginia',      'visibility', vis('visible'));

    const showMajorCities = !satellite && (step.id === 'virginia-zoom' || step.id === 'data-centre-alley');
    const showLocalCities = !satellite && step.id === 'data-centre-alley';
    map.setLayoutProperty('city-dots-major',   'visibility', showMajorCities ? 'visible' : 'none');
    map.setLayoutProperty('city-labels-major', 'visibility', showMajorCities ? 'visible' : 'none');
    map.setLayoutProperty('city-dots-local',   'visibility', showLocalCities ? 'visible' : 'none');
    map.setLayoutProperty('city-labels-local', 'visibility', showLocalCities ? 'visible' : 'none');

    map.setPaintProperty('dc-clusters',   'circle-color',   clusterColorScale);
    map.setPaintProperty('dc-clusters',   'circle-opacity', 0.8);

    if (step.id === 'data-centre-alley') {
      map.setPaintProperty('dc-unclustered', 'circle-color',   '#005DFF');
      map.setPaintProperty('dc-unclustered', 'circle-opacity', 0.85);
    } else {
      map.setPaintProperty('dc-unclustered', 'circle-color',   '#b3cbff');
      map.setPaintProperty('dc-unclustered', 'circle-opacity', 0.6);
    }
  }

  onDestroy(() => map?.remove());
</script>

<div bind:this={container} class="map-container"></div>

<style>
  .map-container {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
</style>
