<script>
  import { base } from '$app/paths';

  let current = 0;

  const images = [
    { year: '2005', src: `${base}/google_earth/2005.jpg` },
    { year: '2010', src: `${base}/google_earth/2010.jpg` },
    { year: '2015', src: `${base}/google_earth/2015.jpg` },
    { year: '2020', src: `${base}/google_earth/2020.jpg` },
    { year: '2025', src: `${base}/google_earth/2025.jpg` },
  ];
</script>

<div class="timelapse">
  <div class="frames">
    {#each images as img, i}
      <div class="frame" class:visible={current === i}>
        <img src={img.src} alt="Loudoun County {img.year}" />
      </div>
    {/each}
    <div class="year">{images[current].year}</div>
  </div>
  <div class="controls">
    <div class="year-labels">
      {#each images as img}
        <span>{img.year}</span>
      {/each}
    </div>
    <input type="range" min="0" max="4" step="1" bind:value={current} />
  </div>
  <div class="caption">Loudoun County, Virginia &middot; Data Centre Alley</div>
</div>

<style>
  .timelapse {
    width: 52vw;
    max-width: 720px;
    min-width: 280px;
    border-radius: 3px;
    overflow: hidden;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.55);
  }

  .frames {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    background: #111;
    overflow: hidden;
  }

  .frame {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.5s ease-in-out;
  }

  .frame.visible {
    opacity: 1;
  }

  .frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .year {
    position: absolute;
    top: 1rem;
    left: 1.2rem;
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 2.2rem;
    font-weight: 700;
    color: #fff;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
    pointer-events: none;
    z-index: 5;
  }

  .controls {
    background: rgba(15, 15, 15, 0.95);
    padding: 0.9rem 1.4rem 1rem;
  }

  .year-labels {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }

  .year-labels span {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.68rem;
    color: #ffffff;
    letter-spacing: 0.05em;
    user-select: none;
  }

  input[type='range'] {
    width: 100%;
    -webkit-appearance: none;
    appearance: none;
    height: 3px;
    background: #444;
    border-radius: 2px;
    outline: none;
    cursor: pointer;
  }

  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #e63946;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
    transition: transform 0.15s;
  }

  input[type='range']::-webkit-slider-thumb:hover {
    transform: scale(1.2);
  }

  input[type='range']::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #e63946;
    border: none;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
  }

  .caption {
    background: rgba(15, 15, 15, 0.95);
    padding: 0 1.4rem 0.7rem;
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #ffffff;
  }
</style>
