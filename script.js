// ============================================================
// ARUSH MANGALAM BAJPAI — PORTFOLIO SCRIPT
// ============================================================
(function(){
"use strict";

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   PROJECT DATA
   ============================================================ */
const PROJECTS = [
  {
    id:"tpm-scope",
    name:"TPM-SCOPE",
    category:"embedded",
    categoryLabel:"Hardware Security",
    summary:"End-to-end TPM 2.0 SPI protocol analyzer that turns raw logic-analyzer captures into structured, human-readable secure-boot transactions.",
    stack:["Python","SPI","TPM 2.0","TCG PTP/FIFO","Secure Boot","JavaScript"],
    date:"May 2026 — Present",
    github:"https://github.com/arushmangalambajpai/TPM-SCOPE",
    website:"https://arushmangalambajpai.github.io/TPM-SCOPE/web",
    overview:"TPM-SCOPE is a Python-based protocol analysis framework that converts raw SPI logic-analyzer captures into structured TPM 2.0 transactions, letting engineers inspect secure boot communication well above the level of raw MOSI/MISO bytes.",
    problem:"Secure boot debugging on TPM-equipped platforms usually means staring at fragmented SPI FIFO bytes with no semantic context, which makes it slow to correlate hardware capture data with the TPM command/response model.",
    solution:"The framework reconstructs fragmented FIFO transfers, decodes TPM PTP register accesses, interprets register payloads instead of raw hex, and integrates with tpmstream to render complete TPM command/response sequences in an interactive browser view.",
    architecture:"A capture-ingestion stage parses raw SPI logs, a reconstruction stage reassembles fragmented FIFO transactions, a decode stage maps register accesses (TPM_ACCESS, TPM_STS, TPM_DATA_FIFO, TPM_INTERFACE_ID) to TPM semantics, and a CSV-driven web visualization layer exposes field-level byte ranges for each transaction.",
    features:[
      "Automatic reconstruction of fragmented TPM SPI transactions",
      "Decoding of TPM PTP FIFO register accesses",
      "Register payload interpretation instead of raw hexadecimal values",
      "Integration with tpmstream for TPM 2.0 command/response decoding",
      "Interactive browser interface for exploring decoded transactions",
      "CSV-based workflow suited to firmware validation and measured boot analysis"
    ],
    challenges:"SPI FIFO transfers frequently arrive fragmented across multiple bus transactions, so reconstructing a coherent TPM command required tracking partial state across capture boundaries rather than assuming one transaction equals one command.",
    lessons:"Bridging low-level hardware capture with high-level protocol semantics benefits enormously from an intermediate structured representation (CSV) that both firmware engineers and security researchers can reason about without re-parsing raw bytes."
  },
  {
    id:"heimdall",
    name:"HEIMDALL",
    category:"embedded",
    categoryLabel:"Digital Design",
    summary:"Configurable hardware/software supervision framework with heartbeat monitoring, challenge-response verification and independent Embedded C and Verilog implementations.",
    stack:["Embedded C","Verilog RTL","FSM","Icarus Verilog","GTKWave"],
    date:"Nov 2025 — Present",
    github:"https://github.com/arushmangalambajpai/HEIMDALL",
    overview:"HEIMDALL is a configurable hardware/software system supervision framework built to improve embedded system reliability through runtime health monitoring, going well beyond a conventional watchdog timer.",
    problem:"A standard watchdog only confirms software is alive; it can't tell whether the software is executing correctly. Embedded platforms that need real fault classification and recovery need a supervisor that verifies functional correctness, not just liveness.",
    solution:"HEIMDALL supervises execution using a configurable Heartbeat Engine, a Challenge-Response Engine for functional verification, an Event Logger for fault history, and a central Supervisor FSM for fault classification and recovery decisions — implemented twice, independently, as an Embedded C reference model and a synthesizable Verilog RTL design.",
    architecture:"Modular monitoring engines (heartbeat, challenge-response) feed a central Supervisor FSM, which classifies faults and drives recovery decisions while the Event Logger records supervision history. The Verilog RTL implementation mirrors the same specification as the C reference model for cross-validation.",
    features:[
      "Modular supervision architecture with independent monitoring engines",
      "Configurable Heartbeat Engine for runtime execution monitoring",
      "Challenge-Response Engine for functional correctness verification",
      "Event Logger for supervision events and fault history",
      "Central Supervisor FSM for fault classification and recovery",
      "Independent Embedded C and Verilog implementations, cross-verified"
    ],
    challenges:"Keeping the Embedded C reference model and the synthesizable Verilog RTL behaviorally identical required treating the C implementation as a golden model and building a simulation harness that could compare both against the same stimulus.",
    lessons:"Verifying RTL against an independently written software reference model (25/25 passing integration tests) surfaced specification ambiguities early — ambiguities that would have been far more expensive to find after synthesis."
  },
  {
    id:"analogflow",
    name:"AnalogFlow",
    category:"embedded",
    categoryLabel:"Analog Design",
    summary:"Automated analog neural circuit characterization framework combining LTspice simulation with Python-driven parameter sweeps and waveform analysis.",
    stack:["LTspice","PyLTSpice","Python","Op-Amps","Matplotlib"],
    date:"Mar 2026 — Present",
    github:"https://github.com/arushmangalambajpai/AnalogFlow",
    overview:"AnalogFlow is a simulation-driven framework for designing, evaluating and characterizing analog neural circuits, combining LTspice with Python automation to remove repetitive manual simulation from analog hardware development.",
    problem:"Characterizing an analog neuron's transfer behavior across many input conditions by hand in LTspice is slow and error-prone, and results are hard to reproduce or compare across design iterations.",
    solution:"AnalogFlow automates parameter sweeps and batch simulations through PyLTSpice, extracts waveforms programmatically, and generates transfer-characteristic and activation plots plus CSV results — turning a manual simulation loop into a reproducible experiment pipeline.",
    architecture:"An analog neuron implemented with operational amplifiers and a comparator-based activation stage is driven through a Python-orchestrated LTspice simulation loop; results are exported to CSV and visualized with Matplotlib for transfer-characteristic and design-space analysis.",
    features:[
      "Analog neuron implementation using op-amps and comparator-based activation",
      "Automated LTspice simulation management via Python and PyLTSpice",
      "Configurable parameter sweeps for input voltages and thresholds",
      "Automatic waveform extraction and CSV result generation",
      "Transfer-characteristic and activation plot visualization",
      "Reusable framework for rapid analog design exploration"
    ],
    challenges:"Orchestrating LTspice from Python required reliably parsing raw waveform output across many sweep configurations without manual intervention, and keeping the sweep space large enough to be meaningful without making simulation runtime impractical.",
    lessons:"Treating analog circuit characterization as a software experiment — with configuration, logging and reproducible outputs — made it far easier to compare design iterations than the ad hoc manual workflow it replaced."
  },
  {
    id:"interrupt-validation",
    name:"InterruptValidation",
    category:"embedded",
    categoryLabel:"Embedded Systems",
    summary:"Register-level Embedded C validation suite for MSP430F5529 peripherals, built without DriverLib to directly exercise interrupts and communication hardware.",
    stack:["Embedded C","MSP430F5529","GPIO","SPI","UART","I²C"],
    github:"https://github.com/arushmangalambajpai/InterruptValidation",
    overview:"InterruptValidation is a collection of standalone register-level Embedded C programs for validating the core peripherals of the TI MSP430F5529, each configuring hardware registers directly rather than going through DriverLib.",
    problem:"DriverLib abstracts away the register-level behavior that firmware engineers need to reason about when debugging timing- and interrupt-sensitive peripheral issues, so a validation suite built on top of it wouldn't exercise the hardware realistically.",
    solution:"Each module configures the relevant peripheral registers by hand and verifies functionality through interrupts, loopback communication, or external hardware integration — covering GPIO, Timer_B, SPI, UART and both self and cross-device I²C.",
    architecture:"Six independent validation modules, each targeting one peripheral: PORT (GPIO interrupt), TIMER (Timer_B interrupt), SPI (loopback), UART (loopback), I²C self-loopback (UCB0 master ↔ UCB1 slave), and I²C cross-device (MSP430 ↔ Arduino).",
    features:[
      "GPIO interrupt validation",
      "Timer_B interrupt validation",
      "SPI loopback communication test",
      "UART loopback communication test",
      "I²C self-loopback between UCB0 master and UCB1 slave",
      "I²C cross-device communication with an Arduino"
    ],
    challenges:"Working entirely at register level in Code Composer Studio meant every peripheral quirk had to be traced back to the MSP430F5529 datasheet rather than an abstraction layer, particularly for correctly sequencing I²C master/slave configuration.",
    lessons:"Direct register-level firmware development builds a much clearer mental model of how a peripheral actually behaves than a DriverLib-based workflow, which pays off when debugging timing-sensitive interrupt interactions."
  },
  {
    id:"astroclassify",
    name:"AstroClassify",
    category:"ml",
    categoryLabel:"Machine Learning",
    summary:"Astronomical object classification on SDSS data comparing a Logistic Regression baseline against a 1D CNN, with robustness evaluation and TensorFlow Lite deployment.",
    stack:["Python","TensorFlow","Scikit-learn","TensorFlow Lite"],
    github:"https://github.com/arushmangalambajpai/AstroClassify",
    overview:"AstroClassify is an end-to-end machine learning project for classifying astronomical objects using Sloan Digital Sky Survey data, comparing a classical baseline against a deep learning model and evaluating both under simulated observational degradation.",
    problem:"Real observational data degrades under noise, seeing conditions and instrument limitations, so a classifier that only performs well on clean benchmark data isn't necessarily useful in practice — robustness needed to be measured directly, not assumed.",
    solution:"The project trains a Logistic Regression baseline and a 1D CNN on SDSS features, simulates observational degradation to stress-test both models, benchmarks their robustness against each other, and optimizes the deployable model with TensorFlow Lite.",
    architecture:"An EDA stage profiles the SDSS feature set; a classical pipeline trains Logistic Regression as a baseline; a 1D CNN operates over the same feature representation; a degradation-simulation stage perturbs inputs to emulate noisier observations; and a TFLite conversion stage produces a lightweight deployable model.",
    features:[
      "Exploratory data analysis on SDSS features",
      "Logistic Regression baseline classifier",
      "1D CNN classifier",
      "Observation degradation simulation",
      "Robustness benchmarking between classical and deep models",
      "TensorFlow Lite optimization for lightweight deployment"
    ],
    challenges:"Simulating realistic observational degradation — rather than generic noise injection — required understanding what actually varies in SDSS-style observations, so the robustness comparison would reflect a meaningful failure mode.",
    lessons:"A simpler model that degrades gracefully can be more valuable in a deployed setting than a more accurate model that is brittle to distribution shift — robustness evaluation changed which model looked like the better choice."
  },
  {
    id:"multi-agent-rag",
    name:"Multi-Agent RAG",
    category:"ml",
    categoryLabel:"AI Research",
    summary:"Research framework comparing collaborative reasoning architectures — single-agent, sequential, debate and parallel — for retrieval-augmented generation under conflicting evidence.",
    stack:["Python","Gemini API","Multi-Agent Systems","RAG"],
    github:"https://github.com/arushmangalambajpai/Multi-Agent-RAG",
    overview:"This project investigates how different collaborative reasoning pipelines affect RAG performance when retrieved sources disagree, provide incomplete evidence, or require the system to refuse answering — holding retrieval method and language model fixed so orchestration strategy is the main variable.",
    problem:"Most RAG evaluations assume retrieved evidence is coherent, but real retrieval frequently returns conflicting or incomplete sources; it isn't clear which multi-agent orchestration strategy actually helps a system handle that conflict well, or refuse appropriately.",
    solution:"The framework compares single-agent, sequential, debate and parallel (with an optional summarizer) architectures, using specialized agents for extraction, relevance, conflict detection, critique, synthesis and refusal judgment, with structured JSON as the agent-to-agent communication format.",
    architecture:"A fixed lexical retrieval stage feeds a swappable orchestration architecture; specialized agents (extraction, relevance, conflict detection, critique, synthesis, refusal judgment) operate over structured JSON state; an evaluation stage scores reasoning quality on conflict-heavy and refusal-oriented datasets.",
    features:[
      "Single-agent, sequential, debate and parallel reasoning pipelines",
      "Specialized agents for extraction, relevance, conflict detection, critique and synthesis",
      "Structured JSON state for robust agent-to-agent communication",
      "Evaluation on conflict-heavy and refusal-oriented datasets",
      "Modular design allowing new architectures without rewriting the pipeline",
      "Explicit refusal judgment as a first-class evaluation criterion"
    ],
    challenges:"Designing datasets and metrics that actually distinguish 'handles conflicting evidence well' from 'sounds confident regardless of evidence quality' required building refusal-aware evaluation rather than standard accuracy scoring.",
    lessons:"Orchestration strategy alone — with retrieval and the underlying model held constant — has a measurable effect on how well a RAG system handles disagreement, which suggests architecture choice deserves as much attention as retrieval quality."
  },
  {
    id:"startup-prediction",
    name:"StartupPrediction",
    category:"ml",
    categoryLabel:"Applied ML",
    summary:"Random Forest framework estimating startup ecosystem potential across Indian districts to guide incubator development and policy outreach.",
    stack:["Python","Pandas","Scikit-learn","Random Forest"],
    github:"https://github.com/arushmangalambajpai/StartupPrediction",
    overview:"StartupPrediction uses a Random Forest regression model to estimate the startup ecosystem potential of Indian districts, trained on Uttar Pradesh district-level data and applied nationwide to surface promising Tier‑2/3 locations for incubator development.",
    problem:"Incubator and policy investment decisions are often made without a systematic, data-driven way to compare ecosystem potential across hundreds of districts on consistent criteria.",
    solution:"The model ingests demographic, educational and industrial indicators (colleges, MSMEs, population, literacy rate), applies standard scaling, and produces startup potential scores, tier classification and ranked district outputs with feature-importance analysis for interpretability.",
    architecture:"A preprocessing stage standardizes district-level features; a Random Forest Regressor produces potential scores; a post-processing stage ranks districts and classifies them into tiers; feature-importance analysis and visualizations support interpretation.",
    features:[
      "Random Forest regression over district-level socio-economic features",
      "StandardScaler preprocessing pipeline",
      "Startup potential scoring and tier classification",
      "District ranking output",
      "Feature-importance analysis for interpretability",
      "Publication-ready visualizations for decision support"
    ],
    challenges:"Training on Uttar Pradesh data and generalizing to a nationwide prediction required being careful about which features would actually transfer across regions with different baseline infrastructure levels.",
    lessons:"Feature-importance analysis mattered as much as raw predictive accuracy here, since the practical goal was giving policymakers an interpretable basis for incubator siting decisions, not just a ranked list."
  },
  {
    id:"viterbi-pos-tagger",
    name:"Viterbi POS Tagger",
    category:"ml",
    categoryLabel:"NLP",
    summary:"Hidden Markov Model part-of-speech tagger built from scratch with Viterbi decoding, Laplace smoothing and unknown-word handling, reaching 85.85% accuracy.",
    stack:["Python","NumPy","Pandas","Regular Expressions"],
    github:"https://github.com/arushmangalambajpai/ViterbiPOSTagger",
    overview:"A complete Hidden Markov Model POS tagger implemented from scratch without external NLP libraries, including a manual Penn Treebank parser, probability estimation, smoothing, Viterbi decoding and unknown-word handling.",
    problem:"Using an off-the-shelf NLP library for POS tagging hides exactly the mechanics — transition/emission estimation, smoothing, dynamic-programming decoding — that make HMM-based tagging work, and unknown words break naive implementations.",
    solution:"The tagger manually parses Penn Treebank .mrg files, estimates first-order transition and emission probabilities with Laplace smoothing, decodes the most likely tag sequence with the Viterbi dynamic-programming algorithm, and handles out-of-vocabulary words explicitly.",
    architecture:"A custom .mrg parser extracts tagged tokens from Penn Treebank data; transition and emission probability tables are estimated with Laplace smoothing; a Viterbi decoder finds the maximum-likelihood tag sequence; an evaluation module reports tagging accuracy; an interactive mode tags arbitrary input sentences.",
    features:[
      "Manual Penn Treebank (.mrg) parser",
      "First-order Hidden Markov Model",
      "Viterbi dynamic-programming decoder",
      "Laplace smoothing for sparse transitions/emissions",
      "Out-of-vocabulary word handling",
      "Interactive sentence tagging with 85.85% accuracy"
    ],
    challenges:"Unknown words are the classic failure mode for HMM taggers trained on a fixed vocabulary, so designing an emission-probability fallback that didn't just default everything to the most common tag took real tuning.",
    lessons:"Building the pipeline from raw Penn Treebank files up — rather than starting from a pre-tokenized dataset — clarified exactly where smoothing and OOV handling actually matter for final accuracy."
  }
];

const HTIMELINE = [
  {date:"2020", title:"Class X — CBSE", desc:"Rapid Global School, 94.6%", accent:false},
  {date:"2022", title:"Class XII — CBSE", desc:"Rapid Global School, 93%", accent:false},
  {date:"2023 — 2027", title:"B.E. Electrical & Electronics", desc:"BITS Pilani", accent:true},
  {date:"Apr 2024 — Dec 2025", title:"Team Anant", desc:"Electrical & Power Subsystem, CubeSat EPS", accent:false},
  {date:"May 2025 — Jul 2025", title:"MeitY Internship", desc:"Startup ecosystem prediction, policy analytics", accent:true},
  {date:"May 2025 — Apr 2026", title:"President, Nirmaan", desc:"200+ member social-impact organization", accent:false},
  {date:"Jun 2026 — Jul 2026", title:"DRDO Research Internship", desc:"TPM 2.0 measured boot on Raspberry Pi 4", accent:true}
];

const TYPE_WORDS = ["Embedded Systems","Machine Learning","Digital Design","Hardware Security","Analog Computing","Protocol Analysis","Runtime Verification","Research"];

/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const minDelay = reduceMotion ? 200 : 1900;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    document.querySelectorAll('.reveal, .pcard').forEach(el => el.classList.add('in-view'));
    startTypewriter();
  }, minDelay);
});
document.body.classList.add('no-scroll');

/* ============================================================
   BACKGROUND CANVAS — circuit / neural / constellation blend
   ============================================================ */
(function bgCanvas(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, dpr;
  let nodes = [];
  let mouse = {x:-9999, y:-9999};

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = document.documentElement.scrollHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    buildNodes();
  }

  function buildNodes(){
    const density = Math.min(90, Math.floor((w*h)/26000));
    nodes = [];
    for(let i=0;i<density;i++){
      nodes.push({
        x: Math.random()*w,
        y: Math.random()*h,
        vx: (Math.random()-0.5)*0.12,
        vy: (Math.random()-0.5)*0.12,
        r: Math.random()*1.6 + 0.6,
        pulse: Math.random()*Math.PI*2
      });
    }
  }

  function step(t){
    ctx.clearRect(0,0,w,h);
    const linkDist = 150;

    for(const n of nodes){
      n.x += n.vx; n.y += n.vy;
      if(n.x < 0 || n.x > w) n.vx *= -1;
      if(n.y < 0 || n.y > h) n.vy *= -1;
      n.pulse += 0.02;
    }

    // links (constellation / neural / circuit hybrid)
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const a = nodes[i], b = nodes[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if(dist < linkDist){
          const alpha = (1 - dist/linkDist) * 0.16;
          ctx.strokeStyle = `rgba(46,111,242,${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          // right-angle "circuit trace" bend for some links
          if((i+j) % 5 === 0){
            ctx.lineTo(b.x, a.y);
            ctx.lineTo(b.x, b.y);
          } else {
            ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();
        }
      }
      // mouse proximity glow link
      const dxm = nodes[i].x - mouse.x, dym = nodes[i].y - mouse.y;
      const dm = Math.sqrt(dxm*dxm + dym*dym);
      if(dm < 220){
        const alpha = (1 - dm/220) * 0.35;
        ctx.strokeStyle = `rgba(63,216,224,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }

    // nodes
    for(const n of nodes){
      const glow = 0.5 + Math.sin(n.pulse)*0.5;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + glow*0.6, 0, Math.PI*2);
      ctx.fillStyle = `rgba(63,216,224,${0.25 + glow*0.25})`;
      ctx.fill();
    }

    if(!reduceMotion){
      requestAnimationFrame(step);
    }
  }

  window.addEventListener('resize', debounce(resize, 200));
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY + window.scrollY; });

  resize();
  requestAnimationFrame(step);
  if(reduceMotion){ step(0); } // draw once
})();

/* ============================================================
   CURSOR GLOW
   ============================================================ */
(function cursorGlow(){
  if(reduceMotion) return;
  const glow = document.getElementById('cursor-glow');
  let raf = null, tx=0, ty=0, cx=0, cy=0;
  window.addEventListener('mousemove', e=>{
    tx = e.clientX; ty = e.clientY;
    if(!raf) raf = requestAnimationFrame(update);
  });
  function update(){
    cx += (tx-cx)*0.18; cy += (ty-cy)*0.18;
    glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
    if(Math.abs(tx-cx) > 0.5 || Math.abs(ty-cy) > 0.5){
      raf = requestAnimationFrame(update);
    } else { raf = null; }
  }
})();

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
(function progressBar(){
  const fill = document.getElementById('progress-fill');
  function update(){
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    fill.style.width = max > 0 ? `${(scrolled/max)*100}%` : '0%';
  }
  window.addEventListener('scroll', update, {passive:true});
  update();
})();

/* ============================================================
   NAV — toggle, active link tracking, blur on scroll
   ============================================================ */
(function nav(){
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', ()=>{
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=>{
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
    });
  });

  const sections = [...document.querySelectorAll('main .section, #hero')];
  const navAnchors = [...document.querySelectorAll('#nav-links a')];
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const id = en.target.id;
        navAnchors.forEach(a=>{
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {rootMargin:'-45% 0px -50% 0px'});
  sections.forEach(s=>obs.observe(s));
})();

/* ============================================================
   TYPEWRITER
   ============================================================ */
function startTypewriter(){
  const el = document.getElementById('typewriter');
  if(!el) return;
  if(reduceMotion){ el.textContent = TYPE_WORDS[0]; return; }
  let wordIdx = 0, charIdx = 0, deleting = false;

  function tick(){
    const word = TYPE_WORDS[wordIdx];
    if(!deleting){
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if(charIdx === word.length){
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if(charIdx === 0){
        deleting = false;
        wordIdx = (wordIdx+1) % TYPE_WORDS.length;
      }
    }
    setTimeout(tick, deleting ? 32 : 62);
  }
  tick();
}

/* ============================================================
   SKILL CAPSULES
   ============================================================ */
(function renderCapsules(){
  document.querySelectorAll('.capsule-row').forEach(row=>{
    const items = row.dataset.capsules.split(',');
    row.innerHTML = items.map((label,i)=>
      `<span class="capsule" style="--i:${i}">${label}</span>`
    ).join('');
  });
})();

/* ============================================================
   PROJECT CARDS
   ============================================================ */
const grid = document.getElementById('projects-grid');

function projectCardHTML(p, idx){
  const catClass = p.category === 'embedded' ? 'embedded' : '';
  return `
  <article class="pcard" data-idx="${idx}" data-cat="${p.category}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="Open details for ${p.name}">
    <div class="pcard-inner">
      <span class="pcard-cat ${catClass}">${p.categoryLabel}</span>
      <h3>${p.name}</h3>
      <p class="pcard-sum">${p.summary}</p>
      <div class="pcard-chips">${p.stack.slice(0,4).map(s=>`<span class="chip">${s}</span>`).join('')}</div>
      <span class="pcard-cta">View project
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </div>
  </article>`;
}

function renderGrid(){
  grid.innerHTML = PROJECTS.map(projectCardHTML).join('');
  bindCardEvents();
  if(!reduceMotion) initRevealObserver(true);
}

function bindCardEvents(){
  grid.querySelectorAll('.pcard').forEach(card=>{
    card.addEventListener('click', ()=> openModal(parseInt(card.dataset.idx,10)));
    card.addEventListener('keydown', e=>{
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openModal(parseInt(card.dataset.idx,10)); }
    });
    if(!reduceMotion){
      card.addEventListener('mousemove', e=>{
        const rect = card.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const inner = card.querySelector('.pcard-inner');
        inner.style.setProperty('--mx', `${mx}px`);
        inner.style.setProperty('--my', `${my}px`);
        const rx = ((my/rect.height) - 0.5) * -6;
        const ry = ((mx/rect.width) - 0.5) * 6;
        card.style.transform = `translateY(-6px) perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('mouseleave', ()=>{ card.style.transform = ''; });
    }
  });
}

/* Filter tabs */
document.querySelectorAll('.ptab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.ptab').forEach(t=>{ t.classList.remove('is-active'); t.setAttribute('aria-selected','false'); });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected','true');
    const filter = tab.dataset.filter;
    grid.querySelectorAll('.pcard').forEach(card=>{
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

/* ============================================================
   PROJECT MODAL
   ============================================================ */
const overlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const modalPrev = document.getElementById('modal-prev');
const modalNext = document.getElementById('modal-next');
let currentIdx = 0;

function iconFor(category){
  if(category === 'embedded'){
    return `<svg viewBox="0 0 200 120" fill="none"><rect x="70" y="35" width="60" height="50" rx="4" stroke="#5b8dff" stroke-width="2"/><path d="M70 50H40M70 65H40M130 50H160M130 65H160M90 35V15M110 35V15M90 85V105M110 85V105" stroke="#5b8dff" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="50" r="3" fill="#3fd8e0"/><circle cx="40" cy="65" r="3" fill="#3fd8e0"/><circle cx="160" cy="50" r="3" fill="#3fd8e0"/><circle cx="160" cy="65" r="3" fill="#3fd8e0"/></svg>`;
  }
  return `<svg viewBox="0 0 200 120" fill="none"><circle cx="45" cy="70" r="6" fill="#d43450"/><circle cx="100" cy="35" r="6" fill="#3fd8e0"/><circle cx="100" cy="90" r="6" fill="#5b8dff"/><circle cx="155" cy="55" r="6" fill="#d43450"/><path d="M45 70L100 35M45 70L100 90M100 35L155 55M100 90L155 55M100 35L100 90" stroke="#5b8dff" stroke-width="1.5" stroke-opacity="0.6"/></svg>`;
}

function modalHTML(p){
  const catClass = p.category === 'embedded' ? 'embedded' : '';
  return `
    <div class="modal-banner">${iconFor(p.category)}</div>
    <span class="modal-cat ${catClass}">${p.categoryLabel}${p.date ? ' · ' + p.date : ''}</span>
    <h2 id="modal-title">${p.name}</h2>
    <div class="modal-links">
      <a class="btn btn-primary magnetic" href="${p.github}" target="_blank" rel="noopener"><span>GitHub</span></a>
      ${p.website ? `<a class="btn btn-ghost magnetic" href="${p.website}" target="_blank" rel="noopener"><span>Live Site</span></a>` : ''}
    </div>
    <div class="modal-section"><h4>Overview</h4><p>${p.overview}</p></div>
    <div class="modal-section"><h4>Problem Statement</h4><p>${p.problem}</p></div>
    <div class="modal-section"><h4>Solution</h4><p>${p.solution}</p></div>
    <div class="modal-section"><h4>Architecture</h4><p>${p.architecture}</p></div>
    <div class="modal-section"><h4>Technology Stack</h4><div class="modal-stack">${p.stack.map(s=>`<span class="chip">${s}</span>`).join('')}</div></div>
    <div class="modal-section"><h4>Key Features</h4><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul></div>
    <div class="modal-section"><h4>Engineering Challenges</h4><p>${p.challenges}</p></div>
    <div class="modal-section"><h4>Lessons Learned</h4><p>${p.lessons}</p></div>
  `;
}

function openModal(idx){
  currentIdx = idx;
  modalBody.innerHTML = modalHTML(PROJECTS[idx]);
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden','false');
  document.body.classList.add('no-scroll');
  modalClose.focus();
}
function closeModal(){
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden','true');
  document.body.classList.remove('no-scroll');
}
function navModal(dir){
  currentIdx = (currentIdx + dir + PROJECTS.length) % PROJECTS.length;
  modalBody.innerHTML = modalHTML(PROJECTS[currentIdx]);
  document.getElementById('modal-panel').scrollTop = 0;
}

modalClose.addEventListener('click', closeModal);
modalPrev.addEventListener('click', ()=>navModal(-1));
modalNext.addEventListener('click', ()=>navModal(1));
overlay.addEventListener('click', e=>{ if(e.target === overlay) closeModal(); });
document.addEventListener('keydown', e=>{
  if(!overlay.classList.contains('open')) return;
  if(e.key === 'Escape') closeModal();
  if(e.key === 'ArrowLeft') navModal(-1);
  if(e.key === 'ArrowRight') navModal(1);
});

/* ============================================================
   HORIZONTAL TIMELINE
   ============================================================ */
(function renderTimeline(){
  const wrap = document.getElementById('htimeline');
  wrap.innerHTML = HTIMELINE.map(t => `
    <div class="tl-item ${t.accent ? 'accent':''}">
      <div class="tl-dot"></div>
      <div class="tl-date">${t.date}</div>
      <div class="tl-title">${t.title}</div>
      <div class="tl-desc">${t.desc}</div>
    </div>
  `).join('');
})();



/* ============================================================
   MAGNETIC BUTTONS
   ============================================================ */
function initMagnetic(){
  if(reduceMotion) return;
  document.querySelectorAll('.magnetic').forEach(btn=>{
    if(btn.dataset.magneticBound) return;
    btn.dataset.magneticBound = '1';
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      const mx = e.clientX - r.left - r.width/2;
      const my = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${mx*0.18}px, ${my*0.35}px)`;
    });
    btn.addEventListener('mouseleave', ()=>{ btn.style.transform = ''; });
  });
}
initMagnetic();
// re-bind after modal content injects new magnetic buttons
const modalObserver = new MutationObserver(initMagnetic);
modalObserver.observe(modalBody, {childList:true});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
let revealObserver = null;
function initRevealObserver(force){
  if(revealObserver && !force){
    document.querySelectorAll('.reveal:not(.in-view)').forEach(el=>revealObserver.observe(el));
    return;
  }
  if(reduceMotion){
    document.querySelectorAll('.reveal, .pcard').forEach(el=>el.classList.add('in-view'));
    return;
  }
  revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        en.target.classList.add('in-view');
        revealObserver.unobserve(en.target);
      }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal, .pcard').forEach(el=>revealObserver.observe(el));
}

/* ============================================================
   UTIL
   ============================================================ */
function debounce(fn, wait){
  let t;
  return (...args)=>{ clearTimeout(t); t = setTimeout(()=>fn(...args), wait); };
}
// Initialize after every module has been created
renderGrid();
initRevealObserver();
initMagnetic();
})();
