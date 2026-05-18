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

  onMount(() => {
    mapboxgl.accessToken = PUBLIC_MAPBOX_TOKEN;

    map = new mapboxgl.Map({
      container,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-98, 39],
      zoom: 3.5,
      pitch: 0,
      bearing: 0,
      attributionControl: false
    });

    map.addControl(new mapboxgl.AttributionControl(), 'bottom-left');

    map.on('load', () => {
      map.addSource('datacenters', {
        type: 'geojson',
        data: '/data/datacenters.geojson'
      });

      // All US data centres — shown at full opacity when no state is highlighted
      map.addLayer({
        id: 'dc-all',
        type: 'circle',
        source: 'datacenters',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 2, 8, 4, 12, 6],
          'circle-color': '#94a3b8',
          'circle-opacity': 0.6,
          'circle-stroke-width': 0
        }
      });

      // Virginia data centres — highlighted in accent colour
      map.addLayer({
        id: 'dc-virginia',
        type: 'circle',
        source: 'datacenters',
        filter: ['==', ['get', 'state_abb'], 'VA'],
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 3, 8, 5, 12, 9, 15, 14],
          'circle-color': '#e63946',
          'circle-opacity': 0,
          'circle-stroke-width': 1,
          'circle-stroke-color': '#c1121f',
          'circle-stroke-opacity': 0
        }
      });

      mapLoaded = true;
      goToStep(currentStep);
    });
  });

  $: if (mapLoaded) goToStep(currentStep);

  function goToStep(index) {
    const step = steps[index];
    if (!step || !map) return;

    map.flyTo({
      center: step.map.center,
      zoom: step.map.zoom,
      pitch: step.map.pitch,
      bearing: step.map.bearing,
      duration: 2200,
      essential: true
    });

    if (step.highlight === 'VA') {
      map.setPaintProperty('dc-all', 'circle-opacity', 0.15);
      map.setPaintProperty('dc-virginia', 'circle-opacity', 0.85);
      map.setPaintProperty('dc-virginia', 'circle-stroke-opacity', 0.5);
    } else {
      map.setPaintProperty('dc-all', 'circle-opacity', 0.6);
      map.setPaintProperty('dc-virginia', 'circle-opacity', 0);
      map.setPaintProperty('dc-virginia', 'circle-stroke-opacity', 0);
    }
  }

  onDestroy(() => map?.remove());
</script>

<div bind:this={container} class="map-container" />

<style>
  .map-container {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
</style>
