<script>
  const clusters = [
    { label: '100+ facilities', color: '#005DFF', radius: 18 },
    { label: '50–99 facilities', color: '#2e6fff', radius: 13 },
    { label: '10–49 facilities', color: '#6699ff', radius: 9 },
    { label: '1–9 facilities',   color: '#b3cbff', radius: 6 },
  ];
</script>

<div class="legend">
  <p class="title">Data Centres</p>
  {#each clusters as c}
    <div class="row">
      <svg width="36" height="36" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r={c.radius} fill={c.color} fill-opacity="0.8"
          stroke="#fff" stroke-width="0.8" stroke-opacity="0.4" />
      </svg>
      <span>{c.label}</span>
    </div>
  {/each}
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

  .row svg {
    flex-shrink: 0;
  }

  .row span {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.72rem;
    color: #444;
  }
</style>
