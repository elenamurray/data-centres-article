<script>
  export let stepId = '';

  let windowWidth = 1440;
  $: s = Math.max(0.55, Math.min(1, windowWidth / 1440));
  $: containerSize = Math.round(32 * s);

  const clusters = [
    { label: '300+ facilities',    color: '#003DB3', size: 28 },
    { label: '100–299 facilities', color: '#005DFF', size: 23 },
    { label: '50–99 facilities',   color: '#2e6fff', size: 18 },
    { label: '10–49 facilities',   color: '#6699ff', size: 13 },
    { label: '1–9 facilities',     color: '#b3cbff', size: 9 },
  ];
</script>

<svelte:window bind:innerWidth={windowWidth} />

<div class="legend">
  <p class="title">Data Centres</p>
  {#if stepId === 'data-centre-alley'}
    <div class="row">
      <span class="dot"></span>
      <span>Each point = 1 data centre</span>
    </div>
  {:else}
    {#each clusters as c}
      <div class="row">
        <span class="swatch-wrap" style="width:{containerSize}px; height:{containerSize}px;">
          <span
            class="icon-swatch"
            style="width:{Math.round(c.size * s)}px; height:{Math.round(c.size * s)}px; background-color:{c.color};"
          ></span>
        </span>
        <span>{c.label}</span>
      </div>
    {/each}
  {/if}
</div>

<style>
  .legend {
    background: rgba(255, 255, 255, 0.88);
    border-radius: 3px;
    padding: 0.75rem 1rem;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
    min-width: 160px;
  }

  .title {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #555;
    margin: 0 0 0.6rem;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin-bottom: 0.1rem;
  }

  .swatch-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .icon-swatch {
    display: block;
    flex-shrink: 0;
    -webkit-mask: url('/icon.png') center / contain no-repeat;
    mask: url('/icon.png') center / contain no-repeat;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #6699ff;
    flex-shrink: 0;
    outline: 1.5px solid #ffffff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
  }

  .row span:last-child {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.72rem;
    color: #444;
  }
</style>
