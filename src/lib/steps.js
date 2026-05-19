const IMAGE_MAP = { center: [-77.45888, 39.01644], zoom: 14.5, pitch: 45, bearing: -17.6 };

export const steps = [
  {
    id: 'us-overview',
    text: 'PLACEHOLDER',
    map: { center: [-98, 39], zoom: 4, pitch: 0, bearing: 0 },
    highlight: null,
    duration: 2.5
  },
  {
    id: 'virginia-zoom',
    text: 'PLACEHOLDER',
    map: { center: [-78.5, 37.8], zoom: 6, pitch: 0, bearing: 0 },
    highlight: 'VA',
    duration: 2.5
  },
  {
    id: 'data-centre-alley',
    text: 'PLACEHOLDER',
    map: { center: [-77.4307, 38.93], zoom: 10, pitch: 0, bearing: 0 },
    highlight: 'VA',
    duration: 2.5
  },
  {
    id: 'address-zoom',
    text: 'PLACEHOLDER',
    map: IMAGE_MAP,
    highlight: 'VA',
    satellite: true,
    duration: 2.5
  },
  {
    id: 'address-timelapse',
    text: 'PLACEHOLDER',
    map: IMAGE_MAP,
    highlight: 'VA',
    satellite: true,
    showTimelapse: true,
    duration: 3
  },
  {
    id: 'us-projects',
    text: 'PLACEHOLDER',
    map: { center: [-98, 39], zoom: 4, pitch: 0, bearing: 0 },
    highlight: null,
    duration: 2.5
  },
  {
    id: 'us-return',
    text: 'PLACEHOLDER',
    map: { center: [-77.5, 38.8], zoom: 7, pitch: 0, bearing: 0 },
    highlight: null,
    duration: 2.5
  }
];
