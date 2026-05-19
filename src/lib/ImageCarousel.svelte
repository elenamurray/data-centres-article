<script>
  const images = [
    { year: 2005, src: '/google_earth/2005.jpg' },
    { year: 2010, src: '/google_earth/2010.jpg' },
    { year: 2015, src: '/google_earth/2015.jpg' },
    { year: 2020, src: '/google_earth/2020.jpg' },
    { year: 2025, src: '/google_earth/2025.jpg' }
  ];

  let current = 0;

  function prev() { if (current > 0) current--; }
  function next() { if (current < images.length - 1) current++; }
</script>

<div class="carousel">
  <div class="image-wrapper">
    <img src={images[current].src} alt="Loudoun County {images[current].year}" />
    <span class="year-label">{images[current].year}</span>
  </div>
  <div class="controls">
    <button on:click={prev} disabled={current === 0}>&larr;</button>
    <div class="timeline">
      {#each images as img, i}
        <button
          class="dot"
          class:active={current === i}
          on:click={() => current = i}
          aria-label="Go to {img.year}"
        ></button>
      {/each}
    </div>
    <button on:click={next} disabled={current === images.length - 1}>&rarr;</button>
  </div>
</div>

<style>
  .carousel {
    background: rgba(255, 255, 255, 0.96);
    border-radius: 3px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }

  .image-wrapper {
    position: relative;
  }

  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    display: block;
  }

  .year-label {
    position: absolute;
    top: 0.6rem;
    left: 0.6rem;
    background: rgba(0, 0, 0, 0.65);
    color: white;
    padding: 0.2rem 0.55rem;
    font-size: 0.8rem;
    font-weight: 700;
    font-family: 'Helvetica Neue', sans-serif;
    border-radius: 2px;
    letter-spacing: 0.04em;
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.65rem 1rem;
  }

  .controls > button {
    background: none;
    border: 1px solid #ddd;
    padding: 0.25rem 0.6rem;
    cursor: pointer;
    border-radius: 2px;
    font-size: 0.85rem;
    color: #333;
    transition: border-color 0.15s;
  }

  .controls > button:disabled {
    opacity: 0.3;
    cursor: default;
  }

  .controls > button:not(:disabled):hover {
    border-color: #999;
  }

  .timeline {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ddd;
    border: none;
    padding: 0;
    cursor: pointer;
    transition: background 0.2s;
  }

  .dot.active {
    background: #e63946;
  }

  .dot:not(.active):hover {
    background: #aaa;
  }
</style>
