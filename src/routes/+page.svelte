<script>
  import Map from '$lib/Map.svelte';
  import Scrollyteller from '$lib/Scrollyteller.svelte';
  import Timelapse from '$lib/Timelapse.svelte';
  import MapLegend from '$lib/MapLegend.svelte';
  import ProjectsLegend from '$lib/ProjectsLegend.svelte';
  import PriceChart from '$lib/PriceChart.svelte';
  import TreatedControlChart from '$lib/TreatedControlChart.svelte';
  import ChartScrolly from '$lib/ChartScrolly.svelte';
  import { steps } from '$lib/steps.js';
  import { base } from '$app/paths';

  const priceChartSteps = [
    'This chart shows how residential electricity prices in Virginia compare with the U.S. average over time.',
    'Up until 2024, residential prices in Virginia remained well below the national average.',
  ];

  const didChartSteps = [
    'By looking at a sample of census tracts in Virginia, that have been matched according to similar demographic characteristics such as population and income, we can compare wholesale electricity prices for tracts with and without data centres over time.',
    'We can observe the same effect as the recently published study mentioned above: tracts with data centres have, on average, higher wholesale electricity prices than those without.',
  ];
  import { fly, fade } from 'svelte/transition';

  export let data;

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
    <img src="{base}/google_earth/title_image.png" alt="Loudoun County, Virginia data centre development" />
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
    As the economy races towards digitalisation and electrification, and increasingly, the use of AI technologies, investment in data centres has soared. Investment in new data centres <a href="https://www.iea.org/reports/energy-and-ai">jumped</a> nearly 70% between 2023 and 2025 – reaching half a trillion USD in 2024. As data centres have proliferated, so have concerns about their effects on local communities. 
  </p>
</section>

<!-- Scrollytelling -->
<section class="scrolly-section">
  <div class="sticky-map">
    <Map {currentStep} />
    {#if showLegend}
      <div class="legend-container" transition:fade={{ duration: 300 }}>
        <MapLegend />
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
      As public backlash against data centres in the U.S. has mounted, residents have drawn attention to the <a href="https://www.wri.org/insights/us-data-center-growth-impacts">impacts</a> of data centres 
      on noise pollution, land use, water use, broader climate impacts and health effects for local communities. 
      Yet one issue stands out persistently, and is increasingly being drawn 
      into political debates: the energy demands of data centres. 
    </p>
    <p>
      With rising electricity bills front of mind for voters, many are blaming data centres for driving up household energy costs. 
      A recent Washington Post-Schar School <a href="https://www.washingtonpost.com/business/2026/04/15/data-centers-poll-virginia/">poll</a> 
      found that 57% of registered voters in Virginia believe data centres are having a negative impact 
      on home energy bills, as opposed to 14% who say they are helping. Broader data centre sentiments
      are also shifting: only 35% of registered voters in Virginia would be comfortable with a new data 
      centre being built in their community — a marked drop from 69% of voters in 2023.
    </p>
    <p>
      The backlash has spilled over into state <a href="https://virginiamercury.com/2026/02/24/senators-propose-phasing-out-data-center-tax-credit-house-budget-keeps-it/">politics</a>: in February 2026, the Virginia state 
      Senate proposed a budget to phase out a sales tax exemption for the data centre industry, 
      which Senate lawmakers estimate is costing the state $1.6 billion every year in revenue from the 
      industry. A local Senator justified the tax exemption rescission by stating: “[d]ata centers also
      come with a lot of other costs, and they take a lot of energy [...] [t]he cost of that is shared 
      not only by the data center, but also by rate payers”.
    </p>
    <p>
      The expansion of data centres alongside rising electricity bills has made it natural to draw a 
      connection between the two, particularly amid widespread <a href="https://www.bloomberg.com/graphics/2025-ai-data-centers-electricity-prices/">media</a> coverage linking them. Yet energy 
      markets are complex, and identifying the effects of data centres on energy prices is 
      not a straightforward task.
    </p>
    <h3 class="section-subheading">Data Centres in Energy Grids</h3>
    <p>
      Data centres can affect residential electricity prices in two main <a href="https://www.nytimes.com/2026/02/19/climate/data-centers-power-bills.html">ways</a>. 
      First, connecting new data 
      centres to the grid can require investment in infrastructure, including additional 
      transmission lines and new power generation capacity. Utilities may recover part of the expense 
      through electricity bills. Second, 
      once data centres begin operating, they can place upward pressure on prices by increasing overall 
      electricity demand.
    </p>
    <p>
      There is also concern that future demand for data centres may be overstated. 
      To connect to the grid, developers must join utility interconnection queues, 
      which utilities use to plan future infrastructure investments. But developers 
      sometimes submit speculative requests to multiple utility providers before finalising 
      a location, a <a href="https://www.latitudemedia.com/news/phantom-data-centers-are-flooding-the-load-queue/">practice</a> known as “queue shopping”. 
    </p>
    <p>
      If utilities make investments based on 
      projected demand that never materialises, the costs of those investments may ultimately be 
      borne by ratepayers rather than the data centre operators who abandon the projects. In response, 
      some utilities have <a href="https://eelp.law.harvard.edu/wp-content/uploads/2025/03/Harvard-ELI-Extracting-Profits-from-the-Public.pdf">proposed</a> requiring data centre customers to commit to long-term contracts 
      before receiving service.
    </p>
    <p>
      In March 2026, the Trump administration <a href="https://www.bbc.com/news/articles/cx244kdplnzo">announced</a> a ratepayer protection pledge aimed at ensuring 
      data centre operators “pay their own way”. Seven major technology firms — Google, Microsoft, Meta, 
      Oracle, xAI, OpenAI and Amazon — signed on to the initiative, agreeing to cover the costs of 
      generation resources and power delivery infrastructure associated with data centre operations. 
      President Trump said the pledge would “help keep down utility bills very substantially”. Whether 
      the voluntary agreement will ultimately be implemented and enforced remains unclear.
    </p>
  </div>

  <div class="article-inner">
    <h3 class="section-subheading">A Changing Reality</h3>
    <p>
      While retail electricity prices across sectors in Virginia have risen in nominal terms since 2000, 
      inflation-adjusted prices have <a href="https://www.americanactionforum.org/insight/virginias-new-data-center-electricity-rate-class/">remained</a> relatively stable. In July 2025, the inflation-adjusted 
      average electricity price stood at 11.29 US cents per kilowatt-hour, only marginally higher than 
      the equivalent price in 2001 of 11.20 cents per kilowatt-hour. 
    </p>
  </div>

  <ChartScrolly uid="price-chart" steps={priceChartSteps}>
    <figure class="chart-figure">
      <figcaption>Virginia vs U.S. average residential electricity prices, 2015–2024 (cents per kWh)</figcaption>
      <PriceChart data={data.priceData} />
      <p class="chart-source">Sources: U.S. Energy Information Administration</p>
    </figure>
  </ChartScrolly>

  <div class="article-inner">
    <p>
      However, there are signs that electricity price trends in Virginia may be changing. 
      Rates for residential customers of Dominion, one of Virginia’s largest utilities, 
      <a href="https://www.synapse-energy.com/sites/default/files/Virginia%20Affordability%20Report_12.4.25%2025-082.pdf">increased</a> by 9% between 2024 and 2025, outpacing inflation.
    </p>
    <p>
      A 2024 <a href="https://jlarc.virginia.gov/pdfs/reports/Rpt598-2.pdf">study</a> by Virginia’s Joint Legislative Audit and Review Commission (JLARC) estimated that, 
      without reform, the average household electricity bill in Virginia could rise by between 14 and 37 
      USD per month by 2040 – attributed largely to infrastructure upgrades needed to accommodate growing 
      data centre demand.
    </p>
    <p>
      Concerns have also <a href="https://www.pjm.com/-/media/DotCom/library/reports-notices/load-forecast/2025-load-report.pdf">grown</a> over record-high capacity prices in PJM, the regional electricity market 
      that serves Virginia. Although capacity costs make up only a relatively small share of total 
      electricity bills, the increases have <a href="https://www.utilitydive.com/news/pjm-interconnection-capacity-auction-data-center/808264/">intensified</a> concerns about future affordability. PJM’s 
      Independent Market Monitor has <a href="https://www.monitoringanalytics.com/reports/reports/2025/IMM_Analysis_of_the_20252026_RPM_Base_Residual_Auction_Part_G_20250603_Revised.pdf">stated</a> that conditions in the capacity market are being driven 
      primarily by rising demand from data centres. 
    </p>
    <h3 class="section-subheading">Are Data Centres to Blame?</h3>
    <p>
      Rigorous studies that establish a clear link between data centre growth and 
      higher electricity prices are limited. Data on data centres themselves is hard to find, electricity markets are highly complex,
       and the relationship between demand and prices is difficult to isolate. Much of the evidence so far
       suggests the effects depend on local conditions.
    </p>
    <p>
      In some parts of the U.S., rising electricity demand has not necessarily translated into higher 
      prices. One recent <a href="https://linkinghub.elsevier.com/retrieve/pii/S1040619025000612">study</a> 
      found that states with growing electricity demand between 2019 and 2024 
      actually tended to see lower retail electricity prices on average, partly because utilities were 
      able to spread the costs of grid investments across a larger customer base.
    </p>
    <p>
      Some utility executives have made similar arguments. In February 2026, the chief executive of 
      Pacific Gas and Electric Company (PG&E) <a href="https://www.utilitydive.com/news/data-center-growth-has-helped-pge-cut-rates-11-since-2024-ceo-says/812230/">said</a> rising electricity demand – driven in part by data 
      centres – had helped lower customer bills by spreading the grid’s fixed costs across more users. 
    </p>
    <p>
      Other research has <a href="https://www.ssrn.com/abstract=5475309">found</a> no measurable effect of data centre demand on local residential or 
      commercial electricity prices across the U.S. as a whole.
    </p>
    <p>
      But this might not be the case in Virginia. Unlike regions with spare generation and transmission 
      capacity, Virginia’s electricity network is already under significant strain. The state faces 
      transmission constraints, growing interconnection backlogs, and rapidly rising demand from data 
      centres.
    </p>
    <p>
      Recent studies suggest these pressures are already affecting wholesale electricity markets. 
      One <a href="https://www.dallasfed.org/research/papers/2026/wp2606">study</a> estimated that data centre expansion increased generation costs by between 5% and 15% 
      between 2021 and 2025. Another <a href="https://papers.ssrn.com/abstract=5736562">found</a> that data centre-related demand growth increased localised 
      wholesale electricity prices in Virginia by roughly 70% between 2015 and 2024.  
    </p>
  </div>

  <ChartScrolly uid="did-chart" steps={didChartSteps}>
    <figure class="chart-figure">
      <figcaption>Average wholesale electricity price: tracts with data centres vs control tracts, 2018–2025 ($/MWh)</figcaption>
      <TreatedControlChart data={data.didData} />
      <p class="chart-source">Sources: PJM Interconnection; U.S. Census Bureau, The Pacific Northwest National Laboratory (PNNL) </p>
    </figure>
  </ChartScrolly>

  <div class="article-inner">
    <p>
      Yet, just as it is difficult to verify that data centre energy use is driving up 
      residential electricity costs, it is also difficult to conclusively show that it is not. 
      Researchers have <a href="https://eelp.law.harvard.edu/wp-content/uploads/2025/03/Harvard-ELI-Extracting-Profits-from-the-Public.pdf">pointed</a> to industry secrecy around facilities and utility contracts, as 
      well as political pressure to maintain the economic investment associated with data centre growth, 
      as factors that complicate scrutiny of the industry.
    </p>
    <p>
      Taken together, the current research points to a more nuanced picture than the public debate 
      often suggests. Data centres may not affect electricity prices uniformly across the country. But 
      in regions where electricity infrastructure is already constrained, such as Virginia, their impact 
      is likely to be more pronounced. 
    </p>
    <p>
      More research is needed to understand whether, and under which conditions,
      data centres are driving up bills for ratepayers, or if data centres are just <a href="https://www.aei.org/articles/data-centers-make-easy-targets-for-rising-energy-bills-but-they-are-poor-scapegoats/">'convenient scapegoats'</a>
      for an ageing energy market in need of infrastructure investment. In the meantime,
      policymakers and the public should continue to be wary of the impacts of data centres on local communities – while
      recognising the nuanced nature of the relationship between data centres and electricity prices. 
    </p>
  </div>
</article>

<section class="methodology">
  <div class="methodology-inner">
    <h3>Methodology</h3>
    <p><strong>References from Map Scroller Section</strong></p>
    <p>
      <a href="https://www.vedp.org/industry/data-centers">
        Virginia Economic Development Partnership – Virginia data centre industry overview
      </a><br>

      <a href="https://www.datacenterwatch.org/report">
        Data Center Watch – data centre project delays and community opposition tracking
      </a><br>

      <a href="https://www.pewresearch.org/short-reads/2026/04/13/most-new-data-centers-in-the-us-are-coming-to-rural-areas/">
        Pew Research Center – analysis of the geographic expansion of new U.S. data centres
      </a>
    </p>
    <p><strong>Data Sources</strong></p>

    <p>
      <strong>Map Visuals</strong><br>
    
      <a href="https://data.msdlive.org/records/p147s-4h760">
        IM3 Open Source Data Center Atlas
      </a><br>
    
      <a href="https://www.datacenterwatch.org/report">
        Data Center Watch
      </a><br>
    
      <a href="https://earth.google.com/web/">
        Google Earth Satellite Images
      </a><br><br>

      <strong>Graph 1</strong><br>
    
      <a href="https://www.eia.gov/electricity/data/browser/#/topic/7?agg=0,1&geo=g0000001&endsec=u&linechart=ELEC.PRICE.US-RES.A~ELEC.PRICE.VA-ALL.A~ELEC.PRICE.VA-RES.A~ELEC.PRICE.VA-COM.A~ELEC.PRICE.VA-IND.A~ELEC.PRICE.US-ALL.A~ELEC.PRICE.US-COM.A~ELEC.PRICE.US-IND.A&columnchart=ELEC.PRICE.US-ALL.A&map=ELEC.PRICE.US-ALL.A&freq=A&start=2015&end=2025&ctype=linechart&ltype=pin&rtype=s&pin=&rse=0&maptype=0">
        EIA – Retail Energy Prices
      </a><br><br>
    
      <strong>Graph 2</strong><br>
    
      <a href="https://dataminer2.pjm.com/feed/rt_hrl_lmps/definition">
        PJM Wholesale Pricing Data
      </a><br>
    
      <a href="https://www.census.gov/data/developers/data-sets/acs-5year.html">
        U.S. Census Bureau – Demographics
      </a><br>
    
      <a href="https://ourgridfuture.org/">
        Substation Data
      </a>
    </p>
    <p>
      Data Centres Data: 
      The Pacific Northwest National Laboratory (PNNL) has compiled a dataset of existing data centre facilities across the United States - the IM3 Open Source Data Center Atlas. The locations of these facilities are derived from OpenStreetMap (OSM), a crowd-sourced database. At the time of writing it was last updated in February 2026. 
    </p>
    <p>
      Wholesale Price Data:
      Graph 2 uses wholesale electricity price data from PJM, the regional transmission organisation that operates across Virginia. PJM uses a nodal pricing system known as Locational Marginal Pricing (LMP), in which electricity prices are calculated at thousands of individual nodes across the transmission network, typically corresponding to substations or grid connection points.
      LMP data was sourced from PJM’s public Data Miner 2 platform through its open API. PJM publishes hourly real-time electricity prices at the pricing node (pnode) level, where each pnode represents a physical location within the grid at which electricity prices are calculated and recorded.
      As PJM’s published LMP data does not include geographic coordinates, pnode names were matched to corresponding substations using naming conventions within the transmission network. Substation coordinates were then used to infer the geographic locations of pnodes. Substation location data was sourced from an open-source dataset published by Oak Ridge National Laboratory and partner institutions in 2022. 
     The matching process identified 499 geolocated substations, corresponding to 1,139 unique pnode IDs. Multiple pnodes can share the same substation location while retaining distinct identifiers. The dataset was then filtered to include only Virginia-based pnodes and restricted to pnodes classified as “LOAD”, resulting in a final sample of 899 unique pnode identifiers. Hourly LMP data was collected for the period between January 2015 and December 2025.
    </p>
    <p>
      Graph 2 includes data from a matched sample of 10 census tracts containing at least 1 data centre, and 57 control tracts (without data centres). Tracts are matched according to: log population, proportion of white residents, proportion of residents with at least a high school education, log median household income, and log number of housing units from pre-treatment tract-level ACS data. Balancing is implemented as treated census tracts may have systematically different pre-treatment characteristics to control tracts, that could otherwise confound the relationship between treatment and prices. Prices are averaged across nodes if there are multiple in a tract. The treatment year of a tract is verified by combining manual research with AI-assisted data collection and verification, to construct a year variable for data centre entry – either the construction completion year or the beginning year of operation – from facility profiles on Baxtel.com (a data centre intelligence platform providing power capacity, location, and construction information), permitting and interconnection records, and operator publications.
    </p>
    <p>
    Research, data collection, processing and analysis, design, and writing by Elena Murray. Thank you also to Corbin Cerby who contributed to the data collection and research used for this article.
    </p>
  </div>
</section>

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
    margin: 0 0 1.5rem;  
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
    padding: 5rem 0 6rem;
  }

  .article-inner {
    max-width: 680px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .article-inner p {
    font-size: 1.1rem;
    line-height: 1.85;
    margin: 0 0 1.5rem;
  }

  .section-subheading {
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.3;
    margin: 3rem 0 1rem;
    color: #2b2b2b;
    font-family: Georgia, "Times New Roman", serif;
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

  .chart-figure {
    margin: 2rem 0;
  }

  .chart-figure figcaption {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #555;
    margin-bottom: 0.5rem;
  }

  /* ── Methodology ── */
  .methodology {
    border-top: 1px solid #e8e8e4;
    padding: 3rem 2rem 4rem;
  }

  .methodology-inner {
    max-width: 680px;
    margin: 0 auto;
  }

  .methodology h3 {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #aaa;
    font-weight: 600;
    margin: 0 0 0.75rem;
  }

  .methodology p {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.82rem;
    line-height: 1.7;
    color: #999;
    margin: 0 0 0.75rem;
  }

  .chart-source {
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.75rem !important;
    color: #999 !important;
    margin-top: 0.5rem !important;
    margin-bottom: 0 !important;
  }
</style>
