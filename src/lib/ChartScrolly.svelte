<script>
  import { onMount, onDestroy } from 'svelte';

  let { steps = [], uid = 'chart-scrolly' } = $props();

  let currentStep = $state(-1);
  let scroller;

  onMount(async () => {
    const { default: scrollama } = await import('scrollama');
    scroller = scrollama();
    scroller
      .setup({ step: `#${uid} .cs-step`, offset: 0.6 })
      .onStepEnter(({ index }) => { currentStep = index; })
      .onStepExit(({ index, direction }) => {
        if (direction === 'up' && index === 0) currentStep = -1;
      });

    const onResize = () => scroller.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  onDestroy(() => scroller?.destroy());
</script>

<div class="chart-scrolly" id={uid}>
  <div class="cs-steps">
    {#each steps as step, i}
      <div class="cs-step">
        <p class="cs-text" class:active={currentStep === i}>{@html step}</p>
      </div>
    {/each}
    <div class="cs-spacer"></div>
  </div>

  <div class="cs-chart">
    <slot />
  </div>
</div>

<style>
  .chart-scrolly {
    display: grid;
    grid-template-columns: 2fr 3fr;
    align-items: start;
    position: relative;
    padding: 0 2rem;
  }

  /* Text column — scrolls naturally */
  .cs-steps {
    position: relative;
  }

  .cs-step {
    height: 80vh;
    display: flex;
    align-items: center;
    padding-right: 3rem;
  }

  .cs-text {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1.05rem;
    line-height: 1.8;
    color: #1a1a2e;
    margin: 0;
    opacity: 0.25;
    transition: opacity 0.4s ease;
  }

  .cs-text.active {
    opacity: 1;
  }

  .cs-spacer {
    height: 40vh;
  }

  /* Chart column — sticks in place while text scrolls */
  .cs-chart {
    position: sticky;
    top: 15vh;
  }
</style>
