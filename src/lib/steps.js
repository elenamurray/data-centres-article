const IMAGE_MAP = { center: [-77.45888, 39.01644], zoom: 14.5, pitch: 45, bearing: -17.6 };

export const steps = [
  {
    id: 'us-overview',
    text: 'Despite growing investment worldwide, the United States remains the dominant market for data centres. Unlike other energy-intensive industries, data centres have historically concentrated in clusters – 90% of U.S. data centres are located within 5 miles of another.',
    map: { center: [-98, 39], zoom: 4, pitch: 0, bearing: 0 },
    highlight: null,
    duration: 2.5
  },
  {
    id: 'virginia-zoom',
    text: 'With almost 400 operational data centres and 287 planned, including 35% of all known hyperscale data centres globally, Virginia far outpaces every other market in the U.S.',
    map: { center: [-78.5, 37.8], zoom: 6, pitch: 0, bearing: 0 },
    highlight: 'VA',
    duration: 2.5
  },
  {
    id: 'data-centre-alley',
    text: "Nowhere is this more apparent than the area known as ‘Data Center Alley’ in Northern Virginia, which has the highest concentration of data centres anywhere in the world.",
    map: { center: [-77.4307, 38.93], zoom: 10, pitch: 0, bearing: 0 },
    highlight: 'VA',
    duration: 2.5
  },
  {
    id: 'address-zoom',
    text: "It's difficult to imagine the scale of the buildout by looking at data points on a map. Satellite imagery of the area shows the scale and pace of development in the area.",
    map: IMAGE_MAP,
    highlight: 'VA',
    satellite: true,
    duration: 2.5
  },
  {
    id: 'address-timelapse',
    text: 'Use the slider to explore how this part of Data Center Alley has changed over the past 20 years.',
    map: IMAGE_MAP,
    highlight: 'VA',
    satellite: true,
    showTimelapse: true,
    duration: 3
  },
  {
    id: 'us-projects',
    text: 'In response to the buildout, public backlash has mounted. $64 billion USD in data centre projects across the U.S. were blocked or delayed by local authorities in the last two years.',
    map: { center: [-98, 39], zoom: 4, pitch: 0, bearing: 0 },
    highlight: null,
    duration: 2.5
  },
  {
    id: 'us-return',
    text: 'Virginia now sits at the centre of the growing backlash against data centres. The state is home to more than 40 community and activist groups opposing new projects.',
    map: { center: [-77.5, 38.8], zoom: 7, pitch: 0, bearing: 0 },
    highlight: null,
    duration: 2.5
  }
];
