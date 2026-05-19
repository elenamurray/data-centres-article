<script>
  import { onMount, onDestroy } from 'svelte';
  import { steps } from '$lib/steps.js';

  export let currentStep = 0;

  let scroller;

  onMount(async () => {
    const { default: scrollama } = await import('scrollama');
    scroller = scrollama();

    scroller
      .setup({ step: '.scroll-step', offset: 0.85 })
      .onStepEnter(({ index }) => { currentStep = index; })
      .onStepExit(({ index, direction }) => {
        // When scrolling back up past the first step, reset to step 0
        if (direction === 'up' && index === 0) currentStep = 0;
      });

    const onResize = () => scroller.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  onDestroy(() => scroller?.destroy());
</script>

<div class="steps-container">
  {#each steps as step, i}
    <div class="scroll-step" class:active={currentStep === i} style="height: {(step.duration ?? 1) * 100}vh">
        <div class="step-card">
        <p>{step.text}</p>
      </div>
    </div>
  {/each}
  <div class="spacer"></div>
</div>

<style>
  .steps-container {
    position: relative;
    z-index: 10;
    pointer-events: none;
  }

  .scroll-step {
    display: block;
    padding: 0 0 0 clamp(1.5rem, 4vw, 3.5rem);
    pointer-events: none;
  }

  .step-card {
    position: sticky;
    bottom: clamp(3rem, 5vh, 5rem);
    display: inline-block;
    background: rgba(255, 255, 255, 0.75);
    padding: 1.5rem 1.75rem;
    width: clamp(260px, 28vw, 380px);
    border-radius: 2px;
    box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
    pointer-events: auto;
    transition: opacity 0.0s;
    opacity: 0.6;
  }

  .scroll-step.active .step-card {
    opacity: 1;
  }

  .step-card p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.75;
    color: #1a1a2e;
    font-family: Georgia, 'Times New Roman', serif;
  }

  .spacer {
    height: 50vh;
  }
</style>
