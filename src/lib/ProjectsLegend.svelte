<div class="legend">
  <p class="title">Blocked &amp; Delayed Projects</p>
  <div class="row">
    <span class="dot"></span>
    <span class="row-label">Each point = 1 data centre</span>
  </div>

  <div class="status-row">
    <svg width="14" height="14" viewBox="0 0 14 14">
      <circle cx="7" cy="7" r="6" fill="#F44D3E" fill-opacity="0.7" stroke="#fff" stroke-width="0.8" stroke-opacity="0.5" />
    </svg>
    <span>Blocked</span>
  </div>
  <div class="status-row">
    <svg width="14" height="14" viewBox="0 0 14 14">
      <circle cx="7" cy="7" r="6" fill="#D4720A" fill-opacity="0.7" stroke="#fff" stroke-width="0.8" stroke-opacity="0.5" />
    </svg>
    <span>Delayed</span>
  </div>

  <p class="size-label">Investment value</p>
  <div class="size-row">
    {#each sizes as s}
      <div class="size-item">
        <svg width={s.r * 2 + 4} height={s.r * 2 + 4} viewBox="0 0 {s.r * 2 + 4} {s.r * 2 + 4}">
          <circle cx={s.r + 2} cy={s.r + 2} r={s.r} fill="#aaa" fill-opacity="0.5" stroke="#fff" stroke-width="0.8" />
        </svg>
        <span>{s.label}</span>
      </div>
    {/each}
  </div>
</div>

<script>
  const sizes = [
    { r: 6,  label: '<$1B' },
    { r: 13, label: '$1–5B' },
    { r: 20, label: '$5–15B' },
    { r: 28, label: '$25B+' },
  ];
</script>

<style>
  .legend {
    background: rgba(255, 255, 255, 0.88);
    border-radius: 3px;
    padding: 0.75rem 1rem;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
    min-width: 170px;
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
    margin-bottom: 0.7rem;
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

  .row-label {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.72rem;
    color: #444;
  }

  .status-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.3rem;
  }

  .status-row span {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.72rem;
    color: #444;
  }

  .size-label {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #888;
    margin: 0.7rem 0 0.4rem;
  }

  .size-row {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
  }

  .size-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }

  .size-item span {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.6rem;
    color: #666;
    white-space: nowrap;
  }
</style>
