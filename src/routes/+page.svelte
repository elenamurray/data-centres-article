<script>
  import Map from '$lib/Map.svelte';
  import Scrollyteller from '$lib/Scrollyteller.svelte';
  import ImageCarousel from '$lib/ImageCarousel.svelte';
  import { steps } from '$lib/steps.js';

  let currentStep = 0;
</script>

<svelte:head>
  <title>Are Data Centres Driving Up Your Electricity Bill?</title>
  <meta name="description" content="The short answer: it depends. For residents in Virginia, home to the data centre capital of the world, higher costs are likely. Elsewhere, the picture is not as clear cut." />
</svelte:head>

<!-- Hero -->
<header class="hero">
  <div class="hero-content">
    <p class="kicker">Data &amp; Energy</p>
    <h1>Are Data Centres Driving Up Your Electricity Bill?</h1>
    <p class="deck">
      The short answer: it depends. For residents in Virginia, home to the data centre capital of the
      world, higher costs are likely. Elsewhere, the picture is not as clear cut.
    </p>
    <p class="byline">By Elena Murray &middot; 19 May, 2026</p>
    <p class="scroll-hint">Scroll to explore ↓</p>
  </div>
</header>

<!-- Scrollytelling -->
<section class="scrolly-section">
  <div class="sticky-map">
    <Map {currentStep} />
    {#if steps[currentStep]?.showCarousel}
      <div class="carousel-overlay">
        <p class="carousel-caption">Loudoun County, Virginia — 20 years of development</p>
        <ImageCarousel />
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
    background: #fafaf8;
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
    justify-content: center;
    background: #1a1a2e;
    color: white;
    text-align: center;
    padding: 4rem 2rem;
  }

  .hero-content {
    max-width: 700px;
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
    font-size: clamp(2rem, 5vw, 3.4rem);
    line-height: 1.15;
    margin: 0 0 1.5rem;
    font-weight: 700;
  }

  .deck {
    font-size: 1.2rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.78);
    margin: 0 0 1.25rem;
  }

  .byline {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.82rem;
    color: rgba(255, 255, 255, 0.45);
    margin: 0 0 3rem;
  }

  .scroll-hint {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.78rem;
    color: rgba(255, 255, 255, 0.35);
    letter-spacing: 0.06em;
    margin: 0;
    animation: nudge 2s ease-in-out infinite;
  }

  @keyframes nudge {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(5px); }
  }

  /* ── Scrollytelling ── */
  .scrolly-section {
    position: relative;
  }

  .sticky-map {
    position: sticky;
    top: 0;
    height: 100vh;
    width: 100%;
  }

  .carousel-overlay {
    position: absolute;
    bottom: 2rem;
    left: 2rem;
    z-index: 20;
    max-width: 360px;
  }

  .carousel-caption {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: #888;
    margin: 0 0 0.4rem;
  }

  /* ── Article ── */
  .article-body {
    background: #fafaf8;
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
