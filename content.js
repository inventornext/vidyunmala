/* =====================================================================
   VIDYUNMALA WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit. Change the words between the
   quotes, save, commit, and the site updates in about a minute.

   Rules:
   1. Keep text inside quotes: "like this".
   2. Every item in a list ends with a comma.
   3. To add an item, copy one whole { ... }, block and paste it below.
   ===================================================================== */

window.SITE = {

  /* ---------- Name and top banner ---------- */
  brand: "Vidyunmala",
  descriptor: "Grid Software",          // shown next to the name everywhere
  brandDevanagari: "विद्युन्माला",
  meaning: "a garland of lightning",
  heroTitle: "Intelligence for the",
  heroTitleGlow: "living grid",
  heroText: "We build software that lets homes, batteries and electric vehicles trade, charge and balance power on their own, safely and inside the limits of the real network.",

  /* ---------- The story behind the name ---------- */
  story: "A power grid is thousands of homes strung on one thread, with energy running through it. In Sanskrit that picture has a name: vidyunmala, a garland of lightning. Our work is to make every bead on that garland smarter, so power flows to where it is needed, at a fair price, without stressing the wires.",

  /* ---------- What we do ----------
     icon choices: "p2p", "ev", "microgrid", "optimise"                  */
  services: [
    {
      icon: "p2p",
      title: "Peer-to-peer energy trading",
      text: "A complete blockchain trading platform where homes with solar and storage sell surplus power to neighbours, with automatic fallback to the utility and checks against network limits.",
      tags: ["Smart contracts", "Matching engine", "Community storage"],
    },
    {
      icon: "ev",
      title: "EV charging coordination",
      text: "Price signals that spread electric vehicles across charging stations by themselves, easing local congestion on the distribution grid without a central controller.",
      tags: ["Locational pricing", "Decentralised", "Grid-aware"],
    },
    {
      icon: "microgrid",
      title: "Microgrid planning and dispatch",
      text: "Day-ahead dispatch for islanded and grid-connected microgrids, with droop control and demand response, for campuses, housing societies and industrial sites.",
      tags: ["Droop control", "Demand response", "24-hour schedules"],
    },
    {
      icon: "optimise",
      title: "Grid optimisation",
      text: "Custom optimisation for hard power-system problems, using our own metaheuristics and benchmarking tools, tested on standard IEEE networks.",
      tags: ["Metaheuristics", "IEEE test systems", "Benchmarking"],
    },
  ],

  /* ---------- EV section (second animation) ---------- */
  evTitle: "Cars that find the quiet charger",
  evText: "Each station publishes a price that rises with local congestion. Every driver simply picks the best deal, and the load spreads out across the city. No central controller, no overloaded feeder.",

  /* ---------- Published research ----------
     link: paste the DOI link when you have it, or leave it as ""        */
  papers: [
    {
      title: "End-to-End Blockchain-Enabled Peer-to-Peer Energy Trading with Storage, Utility Fallback, and Grid Impact Analysis",
      journal: "Sustainable Energy, Grids and Networks (Elsevier), vol. 48, 102606",
      year: "2026",
      link: "https://doi.org/10.1016/j.segan.2026.102606",
    },
    {
      title: "Decentralised Dispatch of Mobile Energy Storage Using Closed-Form Locational Pricing in Coupled Traffic-Power Networks",
      journal: "Journal of Energy Storage (Elsevier), vol. 189, 126446",
      year: "2026",
      link: "https://doi.org/10.1016/j.est.2026.126446",
    },
  ],

  /* ---------- How we work ---------- */
  steps: [
    { title: "Model the real network", text: "Every project starts from AC power flow on a real or standard feeder, not a simplified copper plate." },
    { title: "Design the market or controller", text: "Prices, bids and control rules are designed together with the physics, so they respect voltage and line limits." },
    { title: "Prove it in simulation", text: "We test against strong baselines on IEEE test systems and real load data before anything goes live." },
    { title: "Ship working software", text: "Not just a paper: dashboards, APIs and code that a utility, developer or community can actually run." },
  ],

  /* ---------- Founder ---------- */
  founder: {
    name: "Ganesh Kumar Pandey",
    role: "Founder",
    text: "PhD researcher in Electrical Engineering at IIT Kharagpur, working on smart grids, energy markets and AI for power systems. Every piece of research here was built from scratch and is designed to be implemented, not to stay on paper.",
    links: [
      { label: "Research website", url: "https://inventornext.github.io/ganesh/" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=xZS1GdsAAAAJ" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/inventornext" },
    ],
  },

  /* ---------- Contact ---------- */
  contact: {
    email: "ganeshpandey.ee@gmail.com",
    location: "India",
    text: "Planning a solar community, an EV charging network or a microgrid? Tell us about it.",
  },
};
