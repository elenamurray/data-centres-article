<script>
  import Map from '$lib/Map.svelte';
  import Scrollyteller from '$lib/Scrollyteller.svelte';
  import Timelapse from '$lib/Timelapse.svelte';
  import MapLegend from '$lib/MapLegend.svelte';
  import ProjectsLegend from '$lib/ProjectsLegend.svelte';
  import { steps } from '$lib/steps.js';
  import { fly, fade } from 'svelte/transition';

  let currentStep = 0;
  $: showTimelapse = steps[currentStep]?.showTimelapse ?? false;
  $: showLegend = !steps[currentStep]?.satellite && !steps[currentStep]?.showTimelapse && steps[currentStep]?.id !== 'us-projects' && steps[currentStep]?.id !== 'us-return';
  $: showProjectsLegend = steps[currentStep]?.id === 'us-projects' || steps[currentStep]?.id === 'us-return';
</script>

<svelte:head>
  <title>Are Data Centres Driving Up Your Electricity Bill?</title>
  <meta name="description" content="The short answer: it depends. For residents in Virginia, home to the data centre capital of the world, higher costs are likely. Elsewhere, the picture is not as clear cut." />
</svelte:head>

<!-- Hero -->
<header class="hero">
  <div class="hero-image">
    <!-- Replace with your hero image — e.g. a data centre aerial photo -->
    <img src="/google_earth/title_image.png" alt="Loudoun County, Virginia data centre development" />
  </div>
  <div class="hero-text">
    <p class="kicker">Hertie School: Data Journalism</p>
    <h1>Are Data Centres Driving Up Your Electricity Bill?</h1>
    <p class="deck">
      The short answer: it depends. For residents in Virginia, home to the data centre capital of the
      world, higher costs are likely. Elsewhere, the picture is not as clear cut.
    </p>
    <p class="byline">By Elena Murray &middot; 19 May, 2026</p>
    <p class="scroll-hint">Scroll to explore ↓</p>
  </div>
</header>

<!-- Intro text -->
<section class="intro-text">
  <p>
    Driven by the rise of artificial intelligence and an increasingly digital global economy,
    investment in new data centres jumped nearly 70% between 2023 and 2025 – reaching half a
    trillion USD in 2024 (IEA, 2025). Despite growing investment worldwide, the United States
    remains the dominant market for data centres.
  </p>
</section>

<!-- Scrollytelling -->
<section class="scrolly-section">
  <div class="sticky-map">
    <Map {currentStep} />
    {#if showLegend}
      <div class="legend-container" transition:fade={{ duration: 300 }}>
        <MapLegend stepId={steps[currentStep]?.id ?? ''} />
      </div>
    {/if}
    {#if showProjectsLegend}
      <div class="legend-container" transition:fade={{ duration: 300 }}>
        <ProjectsLegend />
      </div>
    {/if}
    {#if showTimelapse}
      <div class="timelapse-overlay" transition:fly={{ y: 24, duration: 500, opacity: 0 }}>
        <Timelapse />
      </div>
    {/if}
  </div>
  <Scrollyteller bind:currentStep />
</section>

<!-- Long-form article -->
<article class="article-body">
  <div class="article-inner">
    <p>
      With rising electricity bills front of mind for voters, many are pointing the finger at data
      centres for driving up their household energy costs. While data centres likely have a role to
      play, particularly in Virginia — the answer is not as clear cut across the U.S.
    </p>

    <!-- LONGER TEXT ARTICLE HERE -->
    <p class="placeholder">[Article text to be added here]</p>

    <!-- GRAPH HERE -->
    <div class="chart-placeholder">[Chart 1 to be added here]</div>

    <!-- MORE TEXT HERE -->
    <p class="placeholder">[More article text to be added here]</p>

    <!-- GRAPH HERE -->
    <div class="chart-placeholder">[Chart 2 to be added here]</div>

    <h2>Conclusion</h2>
    <p class="placeholder">[Conclusion to be added here]</p>
  </div>
</article>

<style>
  :global(body) {
    margin: 0;
    font-family: Georgia, 'Times New Roman', serif;
    background: #ffffff;
    color: #1a1a2e;
  }

  :global(*) {
    box-sizing: border-box;
  }

  /* ── Hero ── */
  .hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    background: #ffffff;
    color: #1a1a2e;
  }

  .hero-image {
    flex: 0 0 52%;
    padding: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero-image img {
    width: 100%;
    height: auto;
    max-height: 85vh;
    object-fit: contain;
    object-position: center;
    display: block;
  }

  .hero-text {
    flex: 1;
    padding: 3rem 4rem 3rem 2rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  @media (max-width: 1024px) {
    .hero {
      flex-direction: column;
    }

    .hero-image {
      flex: none;
      width: 100%;
      padding: 1rem;
    }

    .hero-image img {
      height: auto;
      max-height: 60vw;
      object-fit: contain;
    }

    .hero-text {
      flex: none;
      width: 100%;
      padding: 2.5rem 1.5rem;
    }
  }

  .kicker {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #e63946;
    margin: 0 0 1rem;
  }

  h1 {
    font-size: clamp(1.8rem, 3.5vw, 3rem);
    line-height: 1.15;
    margin: 0 0 1.25rem;
    font-weight: 700;
    font-style: italic;
    color: #1a1a2e;
    max-width: 520px;
  }

  .deck {
    font-size: 1.1rem;
    line-height: 1.65;
    color: #444;
    margin: 0 0 1.25rem;
    max-width: 420px;
  }

  .byline {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.82rem;
    color: #999;
    margin: 0 0 2.5rem;
  }

  .scroll-hint {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.78rem;
    color: #bbb;
    letter-spacing: 0.06em;
    margin: 0;
    animation: nudge 2s ease-in-out infinite;
  }

  @keyframes nudge {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(5px); }
  }

  /* ── Intro text ── */
  .intro-text {
    max-width: 680px;
    margin: 0 auto;
    padding: 4rem 2rem 3rem;
  }

  .intro-text p {
    font-size: 1.2rem;
    line-height: 1.85;
    color: #1a1a2e;
    margin: 0;
  }

  /* ── Scrollytelling ── */
  .scrolly-section {
    position: relative;
  }

  .sticky-map {
    position: sticky;
    top: 0;
    height: 100vh;
    max-height: 100vh;
    width: 100%;
    max-width: 100vw;
    overflow: hidden;
  }

  .legend-container {
    position: absolute;
    bottom: 2.5rem;
    right: 2rem;
    z-index: 20;
  }

  .timelapse-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 20;
    background: rgba(0, 0, 0, 0.3);
    pointer-events: none;
  }

  .timelapse-overlay :global(.timelapse) {
    pointer-events: auto;
  }

  /* ── Article ── */
  .article-body {
    background: #ffffff;
    padding: 5rem 2rem 6rem;
  }

  .article-inner {
    max-width: 680px;
    margin: 0 auto;
  }

  .article-inner p {
    font-size: 1.1rem;
    line-height: 1.85;
    margin: 0 0 1.5rem;
  }

  h2 {
    font-size: 1.75rem;
    margin: 3rem 0 1rem;
    font-weight: 700;
  }

  .placeholder {
    color: #bbb;
    font-style: italic;
    border: 1px dashed #e0e0dc;
    padding: 1rem 1.25rem;
    border-radius: 3px;
    font-size: 0.95rem !important;
  }

  .chart-placeholder {
    background: #f0f0ed;
    border: 1px dashed #d0d0cc;
    border-radius: 3px;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #bbb;
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.85rem;
    margin: 2rem 0;
  }
</style>
