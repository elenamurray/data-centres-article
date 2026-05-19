<script>
  import { scaleLinear, scalePoint } from 'd3-scale';
  import { line, curveMonotoneX } from 'd3-shape';

  let { data = [] } = $props();

  const margin = { top: 20, right: 160, bottom: 40, left: 60 };
  const width = 800;
  const height = 400;
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const series = [
    { key: 'treated', label: 'Tracts with data centres', color: '#e05c2a' },
    { key: 'control', label: 'Control tracts',           color: '#2a7ae0' },
  ];

  const filtered = $derived(data.filter(d => d.year >= 2018));
  const years = $derived(filtered.map(d => d.year));

  const xScale = $derived(
    scalePoint().domain(years).range([0, innerWidth]).padding(0.1)
  );

  const allValues = $derived(
    filtered.flatMap(d => series.map(s => d[s.key]).filter(v => v != null))
  );
  const yMin = $derived(Math.floor(Math.min(...allValues) - 1));
  const yMax = $derived(Math.ceil(Math.max(...allValues) + 1));

  const yScale = $derived(
    scaleLinear().domain([yMin, yMax]).range([innerHeight, 0]).nice()
  );

  const yTicks = $derived(yScale.ticks(6));

  function makeLine(key) {
    const valid = filtered.filter(d => d[key] != null);
    return line()
      .x(d => xScale(d.year))
      .y(d => yScale(d[key]))
      .curve(curveMonotoneX)(valid);
  }

  let tooltip = $state(null);

  function handleMouseMove(event) {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    const scaleX = width / rect.width;
    const mouseX = (event.clientX - rect.left) * scaleX - margin.left;

    const closest = years.reduce((best, year) => {
      const dist = Math.abs(xScale(year) - mouseX);
      return dist < best.dist ? { year, dist } : best;
    }, { year: null, dist: Infinity });

    const row = filtered.find(d => d.year === closest.year);
    if (!row) return;

    const screenX = (xScale(closest.year) + margin.left) / scaleX;

    tooltip = {
      screenX,
      year: closest.year,
      values: series
        .filter(s => row[s.key] != null)
        .map(s => ({ label: s.label, color: s.color, value: row[s.key] })),
    };
  }

  function handleMouseLeave() {
    tooltip = null;
  }
</script>

<div class="chart-wrapper">
  <svg
    viewBox="0 0 {width} {height}"
    role="img"
    aria-label="Average wholesale LMP: tracts with data centres vs control tracts"
    onmousemove={handleMouseMove}
    onmouseleave={handleMouseLeave}
  >
    <g transform="translate({margin.left},{margin.top})">

      <!-- Y gridlines + axis -->
      {#each yTicks as tick}
        <line x1={0} x2={innerWidth} y1={yScale(tick)} y2={yScale(tick)} stroke="#e5e7eb" />
        <text x={-8} y={yScale(tick)} dy="0.35em" text-anchor="end" class="axis-label">${tick}</text>
      {/each}

      <!-- X axis labels -->
      {#each years as year}
        <text x={xScale(year)} y={innerHeight + 24} text-anchor="middle" class="axis-label">{year}</text>
      {/each}

      <!-- Axis lines -->
      <line x1={0} x2={0} y1={0} y2={innerHeight} stroke="#9ca3af" />
      <line x1={0} x2={innerWidth} y1={innerHeight} y2={innerHeight} stroke="#9ca3af" />

      <!-- Y axis title -->
      <text
        transform="rotate(-90)"
        x={-innerHeight / 2}
        y={-44}
        text-anchor="middle"
        class="axis-title"
      >Avg wholesale price ($/MWh)</text>

      <!-- Lines -->
      {#each series as s}
        <path d={makeLine(s.key)} fill="none" stroke={s.color} stroke-width="2.5" />
      {/each}

      <!-- Hover indicator -->
      {#if tooltip}
        <line
          x1={xScale(tooltip.year)} x2={xScale(tooltip.year)}
          y1={0} y2={innerHeight}
          stroke="#6b7280" stroke-dasharray="4 3" stroke-width="1"
        />
        {#each series as s}
          {@const row = filtered.find(d => d.year === tooltip.year)}
          {#if row[s.key] != null}
            <circle
              cx={xScale(tooltip.year)} cy={yScale(row[s.key])}
              r={5} fill={s.color} stroke="white" stroke-width="1.5"
            />
          {/if}
        {/each}
      {/if}

      <!-- Legend -->
      {#each series as s, i}
        <g transform="translate({innerWidth + 16},{i * 24 + 20})">
          <line x1={0} x2={16} y1={7} y2={7} stroke={s.color} stroke-width="2.5" />
          <text x={20} y={11} class="legend-label">{s.label}</text>
        </g>
      {/each}

    </g>
  </svg>

  {#if tooltip}
    <div class="tooltip" style="left: {tooltip.screenX + 12}px; top: {margin.top}px">
      <div class="tooltip-year">{tooltip.year}</div>
      {#each tooltip.values as v}
        <div class="tooltip-row">
          <span class="tooltip-dot" style="background:{v.color}"></span>
          <span class="tooltip-name">{v.label}</span>
          <span class="tooltip-value">${v.value.toFixed(2)}/MWh</span>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .chart-wrapper {
    position: relative;
    width: 100%;
    max-width: 800px;
    font-family: sans-serif;
  }

  svg {
    width: 100%;
    height: auto;
    overflow: visible;
    cursor: crosshair;
  }

  .axis-label {
    font-size: 11px;
    fill: #6b7280;
  }

  .axis-title {
    font-size: 11px;
    fill: #6b7280;
  }

  .legend-label {
    font-size: 11px;
    fill: #374151;
  }

  .tooltip {
    position: absolute;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 8px 12px;
    pointer-events: none;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    white-space: nowrap;
  }

  .tooltip-year {
    font-weight: 600;
    font-size: 13px;
    margin-bottom: 4px;
    color: #111827;
  }

  .tooltip-row {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #374151;
    padding: 1px 0;
  }

  .tooltip-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .tooltip-name {
    flex: 1;
  }

  .tooltip-value {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
</style>
