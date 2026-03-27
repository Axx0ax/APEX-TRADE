import React, { useRef, useState, useEffect, useCallback } from 'react';

const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

// ─── EXPORTED SECTION IDS — used by HeroSection to deep-link ─────────────────
export const SECTION_IDS = {
  overview:     'sp-overview',
  capabilities: 'sp-capabilities',
  process:      'sp-process',
  metrics:      'sp-metrics',
  caseStudy:    'sp-case-study',
  deliverables: 'sp-deliverables',
};

// ─── SERVICE DATA ─────────────────────────────────────────────────────────────
const services = [
  {
    id: '01', code: 'BD', name: 'BRAND IDENTITY',
    tagline: 'The mark that precedes every room you enter.',
    desc: 'We architect complete brand ecosystems — from the atomic mark to the living system that breathes across every touchpoint.',
    deliverables: ['Visual Identity System', 'Brand Strategy', 'Naming & Tone', 'Motion Language', 'Brand Guidelines'],
    accentColor: '#c8d4f0', gradient: 'linear-gradient(135deg, #08080f 0%, #0c0c1a 100%)',
    stat: { val: '340%', label: 'avg. brand recall lift' }, geo: 'diamond',
    heroLine: 'Identity is the first sentence of every conversation you never get to have.',
    overview: 'A brand is not a logo. It is a living system — a constellation of choices that collapses into a single feeling the moment your audience encounters you. We build that system from the ground up: researching your competitive landscape, crystallising your positioning, naming with precision, and designing a visual language with the internal logic to scale across every context it will ever face.',
    sections: [
      { label: 'STRATEGY',       title: 'Position before pixel.',   geo: 'diamond', body: 'Every mark we create begins with weeks of immersive research. We study your competitors, your customers, and the cultural moment you exist within. The visual system is the last thing we design — the first is an airtight strategic brief that makes every subsequent decision inevitable.' },
      { label: 'NAMING',         title: 'Words that own space.',     geo: 'torus',   body: 'The right name is a competitive asset. It is pronounceable, ownable, defensible, and charged with the energy of what you do. We run linguistic audits, trademark screenings, and cultural viability checks across your target markets before a single name goes to presentation.' },
      { label: 'VISUAL LANGUAGE',title: 'Systems that breathe.',     geo: 'ico',     body: 'We do not design logos. We design identity systems — mark, type, colour, motion, photography, layout — all governed by a unified logic that produces the right answer in every context, from a business card to a stadium facade, without losing coherence.' },
      { label: 'MOTION',         title: 'Identity in time.',         geo: 'dodeca',  body: 'In a world of screens, static identity is half an identity. We extend every brand into motion: logo animations, transition language, sound design principles, and living design system documentation your teams can execute without us in the room.' },
    ],
    process: [
      { n: '01', step: 'IMMERSION',   detail: '2–3 weeks of discovery: stakeholder interviews, competitive mapping, customer research, cultural audit.' },
      { n: '02', step: 'STRATEGY',    detail: 'Positioning framework, naming brief, archetype definition, and visual direction hypothesis.' },
      { n: '03', step: 'CREATION',    detail: 'Naming generation and selection, visual identity design across three distinct directions.' },
      { n: '04', step: 'REFINEMENT',  detail: 'One chosen direction taken to full system fidelity: all applications, all touchpoints.' },
      { n: '05', step: 'HANDOFF',     detail: 'Living brand guidelines, asset library, motion principles, and 60-day implementation support.' },
    ],
    metrics: [
      { val: '340%', label: 'Average brand recall lift' }, { val: '12+', label: 'Markets successfully entered' },
      { val: '98%',  label: 'Client retention rate' },     { val: '6–10wk', label: 'Average engagement' },
    ],
    caseStudy: { client: 'MERIDIAN', category: 'Luxury Financial Services', result: 'Complete brand ecosystem delivered across 12 global markets — from visual identity to motion language — in 9 weeks. Brand recall increased 340% in first quarter post-launch.' },
  },
  {
    id: '02', code: 'WD', name: 'WEB DEVELOPMENT',
    tagline: 'Infrastructure built to the standard of your ambition.',
    desc: 'Performant, scalable, and architecturally elegant digital properties. We engineer web experiences that carry weight.',
    deliverables: ['Custom Web Applications', 'CMS Architecture', 'Performance Engineering', 'API Integration', 'DevOps & Deployment'],
    accentColor: '#a8c8a8', gradient: 'linear-gradient(135deg, #060e06 0%, #091209 100%)',
    stat: { val: '99.98%', label: 'avg. uptime SLA' }, geo: 'torus',
    heroLine: 'The web you launch is only as good as the architecture underneath it.',
    overview: 'We build digital properties that perform under pressure. Not templates, not page builders — bespoke, architecturally considered systems engineered for longevity. Our front-ends are surgically fast. Our back-ends are built to absorb growth. Every decision, from framework selection to caching strategy, is made with a ten-year horizon in mind.',
    sections: [
      { label: 'ARCHITECTURE', title: 'Structure before scaffolding.', geo: 'torus',   body: 'Before we write a line of code, we design the system. Technology selection, data modelling, API contracts, caching strategy, CDN topology — every architectural decision documented and approved before build begins.' },
      { label: 'PERFORMANCE',  title: 'Sub-second is the minimum.',   geo: 'box',     body: 'Performance is a feature we treat as a constraint, not an afterthought. We build to Core Web Vitals benchmarks, implement edge caching strategies, and run load testing at 10× your projected peak traffic before any site goes live.' },
      { label: 'CMS & CONTENT',title: 'Power for your team.',         geo: 'diamond', body: 'We architect CMS systems that give your team genuine autonomy — structured content models, preview environments, approval workflows — without the technical debt of monolithic platforms. Headless by default, flexible by design.' },
      { label: 'DEVOPS',       title: 'Shipping is a discipline.',    geo: 'ico',     body: 'CI/CD pipelines, infrastructure-as-code, blue-green deployments, automated rollbacks — we build the deployment machinery that lets your team ship with confidence, not anxiety.' },
    ],
    process: [
      { n: '01', step: 'DISCOVERY',     detail: 'Technical audit of existing infrastructure, requirements gathering, and performance benchmarking.' },
      { n: '02', step: 'ARCHITECTURE',  detail: 'System design documentation: tech stack, data models, API contracts, deployment topology.' },
      { n: '03', step: 'BUILD',         detail: 'Sprint-based development with weekly demos, continuous integration, and real user monitoring.' },
      { n: '04', step: 'QA & LOAD TEST',detail: 'Cross-browser testing, accessibility audit, security review, and load testing at 10× peak traffic.' },
      { n: '05', step: 'LAUNCH',        detail: 'Zero-downtime deployment, monitoring setup, and 90-day post-launch engineering support.' },
    ],
    metrics: [
      { val: '99.98%', label: 'Average uptime SLA' }, { val: '<1.2s', label: 'Median first contentful paint' },
      { val: '2.1M',   label: 'Peak concurrent sessions' }, { val: '0', label: 'Critical security incidents' },
    ],
    caseStudy: { client: 'NOVA', category: 'Immersive E-Commerce Platform', result: 'Next-generation retail experience built from ground up, handling 2.1M peak sessions with sub-1.2s FCP. Conversion rate increased 4.2× in first 60 days post-launch.' },
  },
  {
    id: '03', code: 'SM', name: 'SOCIAL MEDIA MARKETING',
    tagline: 'Presence that commands attention at scale.',
    desc: 'Data-sculpted content strategies that transform social channels into precision instruments.',
    deliverables: ['Channel Strategy', 'Content Architecture', 'Paid Media', 'Influencer Orchestration', 'Analytics & Reporting'],
    accentColor: '#d4b8e8', gradient: 'linear-gradient(135deg, #0c080f 0%, #120a16 100%)',
    stat: { val: '1.8B', label: 'impressions delivered' }, geo: 'ico',
    heroLine: 'Virality is not luck. It is engineered.',
    overview: 'Social media is not a broadcast channel. It is a cultural environment with its own physics — and we understand those physics at a level most agencies do not. We combine behavioural data, cultural listening, creator intelligence, and paid amplification into strategies that build communities with genuine commercial gravity.',
    sections: [
      { label: 'CHANNEL STRATEGY',      title: 'Platform fluency, not presence.',  geo: 'ico',     body: 'Each platform has its own creative language, algorithmic logic, and audience behaviour. We do not create one-size-fits-all content. We design channel-native strategies that work with the algorithm, not against it.' },
      { label: 'CONTENT ARCHITECTURE',  title: 'Content that earns attention.',     geo: 'diamond', body: 'We design content systems — not calendars. A defined set of content pillars, formats, rhythms, and visual rules that make production scalable and brand expression consistent, while leaving room for cultural moment response.' },
      { label: 'PAID MEDIA',            title: 'Every dollar accountable.',         geo: 'torus',   body: 'Our paid social practice is built on a test-learn-scale methodology. We run structured creative testing across audience segments, identify winners with statistical confidence, and reallocate budget within 72 hours.' },
      { label: 'CREATOR INTELLIGENCE',  title: 'Influence with integrity.',         geo: 'dodeca',  body: 'We do not just source influencers. We vet them against audience authenticity scores, brand safety metrics, and historical performance data before a single brief is issued. We manage every relationship, protect every contract.' },
    ],
    process: [
      { n: '01', step: 'AUDIT',      detail: 'Competitive landscape mapping, channel performance audit, audience behavioural analysis.' },
      { n: '02', step: 'STRATEGY',   detail: 'Channel-by-channel strategy, content architecture, paid media framework, creator brief.' },
      { n: '03', step: 'PRODUCTION', detail: 'Content creation, scheduling infrastructure, creator briefing and management.' },
      { n: '04', step: 'AMPLIFY',    detail: 'Paid campaign launch, A/B creative testing, influencer activation, PR amplification.' },
      { n: '05', step: 'OPTIMISE',   detail: 'Weekly performance reviews, monthly strategy recalibration, quarterly channel audits.' },
    ],
    metrics: [
      { val: '1.8B', label: 'Total impressions' },    { val: '38',   label: 'Countries reached' },
      { val: '4.7×', label: 'Average ROAS' },          { val: '220M', label: 'Brand film views' },
    ],
    caseStudy: { client: 'SPECTRA', category: 'Global Launch Campaign', result: 'Synchronized multi-channel campaign across 38 countries. 1.8B impressions, 4.7× ROAS on paid, and a creator programme that delivered 140M organic views with zero brand safety incidents.' },
  },
  {
    id: '04', code: 'UX', name: 'UI/UX DESIGN',
    tagline: 'Interfaces that think before you do.',
    desc: 'Human-centred design elevated to an art form. We map every cognitive beat, every friction point, every moment of delight.',
    deliverables: ['User Research & Testing', 'Information Architecture', 'Wireframing & Prototyping', 'Design Systems', 'Accessibility Audits'],
    accentColor: '#e8d4a0', gradient: 'linear-gradient(135deg, #0f0d06 0%, #16120a 100%)',
    stat: { val: '4.2×', label: 'avg. conversion lift' }, geo: 'dodeca',
    heroLine: 'The best interface is the one the user never consciously notices.',
    overview: 'We design interfaces that dissolve. Not because they are invisible, but because they are so perfectly aligned with how the human mind works that interaction feels effortless. We achieve this through a rigorous process: deep user research, information architecture that mirrors mental models, and pixel-perfect visual design that guides attention with precision.',
    sections: [
      { label: 'RESEARCH',              title: 'Design grounded in truth.',   geo: 'dodeca', body: 'We do not design for hypothetical users. We research real ones. Contextual interviews, task analysis, usability testing, heatmaps, session recordings — we build an empirical picture of how people actually behave, then design for that reality.' },
      { label: 'INFORMATION ARCH.',     title: 'Structure that makes sense.',  geo: 'torus',  body: 'Every interface has a skeleton. Most skeletons are badly assembled. We design information architectures through card sorting, tree testing, and cognitive walkthrough — ensuring every navigation decision maps to how your users already think.' },
      { label: 'DESIGN SYSTEMS',        title: 'Once, correctly, forever.',    geo: 'box',    body: 'We build design systems that scale. Component libraries in Figma and code, with interaction states, accessibility annotations, spacing tokens, and developer handoff documentation thorough enough that your engineering team can build without daily design support.' },
      { label: 'ACCESSIBILITY',         title: 'Inclusion is not optional.',   geo: 'ico',    body: 'We design to WCAG 2.1 AA as a baseline and strive for AAA wherever possible. Accessibility is not a checklist — it is a design philosophy that produces better interfaces for everyone. Every project includes a full WCAG audit before delivery.' },
    ],
    process: [
      { n: '01', step: 'RESEARCH',      detail: 'User interviews, competitive UX audit, heatmap and session recording analysis.' },
      { n: '02', step: 'ARCHITECTURE',  detail: 'Sitemap, user flows, information hierarchy, navigation model, content prioritisation.' },
      { n: '03', step: 'WIREFRAMES',    detail: 'Low-fidelity wireframes for all key flows, validated with usability testing before visual design begins.' },
      { n: '04', step: 'VISUAL DESIGN', detail: 'High-fidelity UI design, interaction specifications, animation principles, design system build.' },
      { n: '05', step: 'HANDOFF',       detail: 'Developer handoff, WCAG audit, post-launch usability testing, and design system documentation.' },
    ],
    metrics: [
      { val: '4.2×', label: 'Conversion rate improvement' }, { val: '82%', label: 'Task completion rate post-redesign' },
      { val: '500+', label: 'User research sessions / yr' },  { val: 'AA',  label: 'WCAG standard on all projects' },
    ],
    caseStudy: { client: 'AXIS', category: 'SaaS Command Platform', result: 'Enterprise control surface redesigned from the ground up. 82% time-on-task reduction. 4.2× conversion lift on trial-to-paid flow. WCAG AA certified. Adopted by 500+ enterprise clients within 6 months.' },
  },
  {
    id: '05', code: 'SD', name: 'SOFTWARE DEVELOPMENT',
    tagline: 'Logic engineered at the frontier.',
    desc: 'From bespoke enterprise platforms to AI-powered pipelines, we build software that solves problems no off-the-shelf tool can touch.',
    deliverables: ['Custom SaaS Platforms', 'AI & ML Integration', 'Mobile Applications', 'API & Microservices', 'Technical Consulting'],
    accentColor: '#f0c8c0', gradient: 'linear-gradient(135deg, #0f0808 0%, #160c0a 100%)',
    stat: { val: '500+', label: 'enterprise deployments' }, geo: 'box',
    heroLine: 'Software is not a product. It is a decision-making machine.',
    overview: 'When the off-the-shelf solution is the constraint, you need software built to specification. We engineer bespoke platforms — from multi-tenant SaaS products to AI-powered intelligence layers — with the architectural rigour of a systems firm and the craft of a product studio. Our code is readable, testable, and designed to be maintained by a team you have not hired yet.',
    sections: [
      { label: 'CUSTOM SAAS',          title: 'Products that scale.',        geo: 'box',     body: 'We design and build multi-tenant SaaS platforms from first principles — data isolation, feature flagging, billing integration, usage metering, role-based access control — the full stack of what makes a SaaS product enterprise-ready, not just functional.' },
      { label: 'AI INTEGRATION',       title: 'Intelligence, not magic.',    geo: 'torus',   body: 'We integrate large language models, computer vision, and predictive models into production systems with the rigour they demand: robust prompt engineering, retrieval-augmented generation architectures, evaluation frameworks, and monitoring for model drift.' },
      { label: 'API & MICROSERVICES',  title: 'Systems that compose.',       geo: 'ico',     body: 'We design APIs as products — versioned, documented, and built to outlast the application that first consumed them. Our microservices architectures follow domain-driven design principles, with clear service boundaries and distributed tracing built in from day one.' },
      { label: 'TECHNICAL CONSULTING', title: 'The honest assessment.',      geo: 'diamond', body: 'Sometimes you do not need us to build — you need us to tell you what is wrong with what you have. Our technical consulting practice conducts architecture reviews, code audits, security assessments, and engineering team evaluations.' },
    ],
    process: [
      { n: '01', step: 'DISCOVERY',     detail: 'Technical requirements workshop, architecture assessment, technology selection, and risk mapping.' },
      { n: '02', step: 'DESIGN',        detail: 'System architecture, API contract design, data modelling, security model, and infrastructure design.' },
      { n: '03', step: 'BUILD',         detail: 'Agile development in two-week sprints with continuous integration, code review, and weekly demos.' },
      { n: '04', step: 'QA & SECURITY', detail: 'Automated testing (unit, integration, E2E), penetration testing, and load testing.' },
      { n: '05', step: 'DEPLOY',        detail: 'Production deployment, monitoring setup, documentation, and ongoing engineering partnership.' },
    ],
    metrics: [
      { val: '500+',  label: 'Enterprise platform deployments' }, { val: '99.99%', label: 'Platform uptime' },
      { val: '<48h',  label: 'Mean time to resolve incidents' },   { val: '0',      label: 'Security breaches in history' },
    ],
    caseStudy: { client: 'CIPHER', category: 'Intelligence Architecture — Sovereign Wealth Fund', result: 'Full-stack intelligence infrastructure connecting 14 disparate data streams into a real-time predictive layer. $4.7T AUM informed by the platform. 99.98% uptime across 3 years of operation.' },
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// ORB COMPONENTS — identical visual language to CraftedDisciplines cards
// ═══════════════════════════════════════════════════════════════════════════════
const useMouseTrack = () => {
  const wrapRef  = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const onMove   = useCallback((e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    mouseRef.current = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: -((e.clientY - r.top) / r.height - 0.5) * 2 };
  }, []);
  const onLeave = useCallback(() => { mouseRef.current = { x: 0, y: 0 }; }, []);
  return { wrapRef, mouseRef, onMove, onLeave };
};

// 01 Crown — pearl orb + counter-rotating halos
const OrbBrandIdentity = ({ isActive }) => {
  const { wrapRef, mouseRef, onMove, onLeave } = useMouseTrack();
  const orbRef = useRef(null); const hlRef = useRef(null);
  const r1 = useRef(null); const r2 = useRef(null); const r3 = useRef(null);
  useEffect(() => {
    let raf; const ph = Math.random() * Math.PI * 2;
    const tick = (t) => {
      const time = t * 0.001; const { x: mx, y: my } = mouseRef.current;
      const fy = Math.sin(time * 0.7 + ph) * 16; const fx = Math.cos(time * 0.45 + ph) * 9;
      const sc = (isActive ? 1.1 : 1) * (1 + Math.sin(time * 1.8 + ph) * 0.018);
      if (orbRef.current) {
        orbRef.current.style.transform = `translate(calc(-50% + ${fx + mx * 9}px), calc(-50% + ${fy - my * 7}px)) scale(${sc})`;
        if (hlRef.current) hlRef.current.style.background = `radial-gradient(ellipse 44% 36% at ${30 + mx * 18}% ${26 - my * 14}%, rgba(255,255,255,${isActive ? 1 : 0.92}) 0%, rgba(255,255,255,0.35) 32%, transparent 65%)`;
      }
      const s1 = isActive ? 0.28 : 0.11; const s2 = isActive ? -0.19 : -0.07; const s3 = isActive ? 0.14 : 0.055;
      if (r1.current) r1.current.style.transform = `rotateX(58deg) rotateZ(${time * s1}rad)`;
      if (r2.current) r2.current.style.transform = `rotateX(72deg) rotateY(0.4rad) rotateZ(${time * s2}rad)`;
      if (r3.current) r3.current.style.transform = `rotateX(40deg) rotateY(0.8rad) rotateZ(${time * s3}rad)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [isActive, mouseRef]);
  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', perspective: '600px' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 280, height: 280, transform: 'translate(-50%,-50%)', background: `radial-gradient(circle, rgba(255,255,255,${isActive ? 0.07 : 0.025}) 0%, transparent 65%)`, borderRadius: '50%', filter: 'blur(30px)', pointerEvents: 'none' }} />
      {[{ ref: r1, w: 210, h: 210 }, { ref: r2, w: 175, h: 175 }, { ref: r3, w: 245, h: 245 }].map(({ ref, w, h }, i) => (
        <div key={i} ref={ref} style={{ position: 'absolute', top: '50%', left: '50%', width: w, height: h, marginLeft: -w/2, marginTop: -h/2, borderRadius: '50%', border: `${[1.2, 0.7, 0.5][i]}px solid rgba(255,255,255,${isActive ? [0.5, 0.3, 0.18][i] : [0.2, 0.1, 0.06][i]})`, pointerEvents: 'none', willChange: 'transform' }} />
      ))}
      <div ref={orbRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 152, height: 152, borderRadius: '50%', overflow: 'hidden', background: 'radial-gradient(circle at 40% 36%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.22) 100%)', border: `1px solid rgba(255,255,255,${isActive ? 0.22 : 0.1})`, boxShadow: isActive ? '0 0 80px rgba(255,255,255,0.12), inset 0 -18px 40px rgba(0,0,0,0.38)' : '0 0 30px rgba(255,255,255,0.04), inset 0 -14px 30px rgba(0,0,0,0.28)', willChange: 'transform', transition: 'box-shadow 0.6s ease' }}>
        <div ref={hlRef} style={{ position: 'absolute', inset: 0, borderRadius: '50%' }} />
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 50% 88%, rgba(0,0,0,0.3) 0%, transparent 50%)' }} />
      </div>
    </div>
  );
};

// 02 Lattice — Fibonacci node constellation
const NODE_COUNT = 28;
const nodePos = Array.from({ length: NODE_COUNT }, (_, i) => {
  const phi = Math.acos(1 - 2 * (i + 0.5) / NODE_COUNT);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return { phi, theta, r: 95 };
});
const OrbWebDev = ({ isActive }) => {
  const { wrapRef, mouseRef, onMove, onLeave } = useMouseTrack();
  const groupRef = useRef(null); const nodeRefs = useRef([]);
  useEffect(() => {
    let raf; const ph = Math.random() * Math.PI * 2;
    const tick = (t) => {
      const time = t * 0.001; const { x: mx, y: my } = mouseRef.current;
      const rotY = time * (isActive ? 0.38 : 0.15) + ph + mx * 0.5;
      const rotX = Math.sin(time * 0.3) * 0.18 - my * 0.2;
      if (groupRef.current) groupRef.current.style.transform = `translateY(${Math.sin(time * 0.65 + ph) * 16}px) rotateX(${rotX}rad) rotateY(${rotY}rad)`;
      nodeRefs.current.forEach((el, i) => {
        if (!el) return;
        const { phi, theta, r } = nodePos[i];
        const nx = r * Math.sin(phi) * Math.cos(theta); const ny = r * Math.cos(phi); const nz = r * Math.sin(phi) * Math.sin(theta);
        const cosR = Math.cos(rotY); const sinR = Math.sin(rotY);
        const sX = nx * cosR + nz * sinR; const sZ = -nx * sinR + nz * cosR;
        const depth = (sZ + r) / (2 * r);
        const pulse = 1 + Math.sin(time * 2.2 + i * 0.4) * 0.35;
        const ds = (2.5 + depth * 2) * pulse;
        el.style.width = `${ds}px`; el.style.height = `${ds}px`;
        el.style.opacity = 0.12 + depth * (isActive ? 0.75 : 0.5);
        el.style.transform = `translate(calc(-50% + ${sX}px), calc(-50% + ${ny}px))`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [isActive, mouseRef]);
  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', perspective: '700px' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 260, height: 260, transform: 'translate(-50%,-50%)', background: `radial-gradient(circle, rgba(255,255,255,${isActive ? 0.05 : 0.015}) 0%, transparent 60%)`, borderRadius: '50%', filter: 'blur(28px)' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 205, height: 205, marginLeft: -102, marginTop: -102, borderRadius: '50%', border: `0.6px solid rgba(255,255,255,${isActive ? 0.14 : 0.05})`, pointerEvents: 'none', transition: 'border-color 0.6s ease' }} />
      <div ref={groupRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, transformStyle: 'preserve-3d', willChange: 'transform' }}>
        {nodePos.map((_, i) => <div key={i} ref={el => nodeRefs.current[i] = el} style={{ position: 'absolute', top: '50%', left: '50%', width: 3, height: 3, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', boxShadow: '0 0 5px rgba(255,255,255,0.6)', pointerEvents: 'none', willChange: 'transform, opacity, width, height' }} />)}
      </div>
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: isActive ? 8 : 5, height: isActive ? 8 : 5, marginLeft: isActive ? -4 : -2.5, marginTop: isActive ? -4 : -2.5, borderRadius: '50%', background: 'white', boxShadow: `0 0 ${isActive ? 20 : 10}px rgba(255,255,255,${isActive ? 0.9 : 0.5})`, transition: 'all 0.5s ease', pointerEvents: 'none' }} />
    </div>
  );
};

// 03 Signal — broadcast ripple rings
const RIPPLE_COUNT = 5;
const OrbitNode = ({ initAngle, radius, speed, isActive }) => {
  const ref = useRef(null);
  useEffect(() => {
    let raf;
    const tick = (t) => {
      const a = initAngle + t * 0.001 * speed * (isActive ? 2 : 1);
      if (ref.current) {
        ref.current.style.transform = `translate(calc(-50% + ${Math.cos(a) * radius}px), calc(-50% + ${Math.sin(a) * radius * 0.45}px))`;
        const d = (Math.sin(a) + 1) / 2;
        ref.current.style.opacity = 0.15 + d * (isActive ? 0.6 : 0.35);
        ref.current.style.zIndex = d > 0.5 ? 5 : -1;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [initAngle, radius, speed, isActive]);
  return <div ref={ref} style={{ position: 'absolute', top: '50%', left: '50%', width: 5, height: 5, marginLeft: -2.5, marginTop: -2.5, borderRadius: '50%', background: 'white', boxShadow: '0 0 6px rgba(255,255,255,0.7)', pointerEvents: 'none', willChange: 'transform, opacity' }} />;
};
const OrbSocialMedia = ({ isActive }) => {
  const { wrapRef, mouseRef, onMove, onLeave } = useMouseTrack();
  const rippleRefs = useRef([]); const coreRef = useRef(null); const floatRef = useRef(null);
  useEffect(() => {
    let raf; const ph = Math.random() * Math.PI * 2;
    const tick = (t) => {
      const time = t * 0.001; const { x: mx, y: my } = mouseRef.current;
      if (floatRef.current) floatRef.current.style.transform = `translate(calc(-50% + ${Math.cos(time * 0.55 + ph) * 8 + mx * 7}px), calc(-50% + ${Math.sin(time * 0.9 + ph) * 14 - my * 6}px))`;
      rippleRefs.current.forEach((el, i) => {
        if (!el) return;
        const rp = (time * (isActive ? 1.1 : 0.55) - i * 0.38 + ph) % (Math.PI * 2);
        const prog = (Math.sin(rp) + 1) / 2;
        const minS = 20 + i * 30; const maxS = 60 + i * 38;
        const sz = minS + (maxS - minS) * prog;
        el.style.width = `${sz}px`; el.style.height = `${sz}px`;
        el.style.marginLeft = `${-sz / 2}px`; el.style.marginTop = `${-sz / 2}px`;
        el.style.opacity = Math.max(0, (1 - prog) * (isActive ? 0.55 : 0.25) * (1 - i * 0.12));
      });
      if (coreRef.current) {
        coreRef.current.style.transform = `scale(${1 + Math.sin(time * 2.8 + ph) * (isActive ? 0.35 : 0.18)})`;
        coreRef.current.style.boxShadow = `0 0 ${isActive ? 24 : 12}px rgba(255,255,255,${isActive ? 0.85 : 0.45}), 0 0 ${isActive ? 48 : 24}px rgba(255,255,255,${isActive ? 0.2 : 0.08})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [isActive, mouseRef]);
  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div ref={floatRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, willChange: 'transform' }}>
        {Array.from({ length: RIPPLE_COUNT }, (_, i) => <div key={i} ref={el => rippleRefs.current[i] = el} style={{ position: 'absolute', top: '50%', left: '50%', borderRadius: '50%', border: `${1.2 - i * 0.18}px solid rgba(255,255,255,0.7)`, pointerEvents: 'none', willChange: 'width, height, opacity' }} />)}
        <div ref={coreRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 14, height: 14, marginLeft: -7, marginTop: -7, borderRadius: '50%', background: 'white', willChange: 'transform, box-shadow', pointerEvents: 'none' }} />
        {[0, 1, 2].map(i => <OrbitNode key={i} initAngle={(i / 3) * Math.PI * 2} radius={70 + i * 22} speed={0.3 + i * 0.12} isActive={isActive} />)}
      </div>
    </div>
  );
};

// 04 Eye — morphing blob with tracking pupil
const OrbUIUX = ({ isActive }) => {
  const { wrapRef, mouseRef, onMove, onLeave } = useMouseTrack();
  const blobRef = useRef(null); const innerRef = useRef(null); const hlRef = useRef(null); const pupilRef = useRef(null);
  useEffect(() => {
    let raf; const ph = Math.random() * Math.PI * 2;
    const tick = (t) => {
      const time = t * 0.001; const { x: mx, y: my } = mouseRef.current;
      const fy = Math.sin(time * 0.75 + ph) * 20; const fx = Math.cos(time * 0.5 + ph) * 12;
      const a = 45 + Math.sin(time * 0.9 + ph) * 15; const b = 55 + Math.cos(time * 0.7 + ph) * 12;
      const c = 35 + Math.sin(time * 1.1 + ph) * 18; const d = 60 + Math.cos(time * 0.85 + ph) * 10;
      const e = 50 + Math.sin(time * 0.6 + ph) * 14; const f = 40 + Math.cos(time * 1.0 + ph) * 16;
      const g = 55 + Math.sin(time * 0.8 + ph) * 12; const h = 45 + Math.cos(time * 0.95 + ph) * 15;
      if (blobRef.current) {
        blobRef.current.style.borderRadius = `${a}% ${100-a}% ${d}% ${100-d}% / ${c}% ${b}% ${100-b}% ${100-c}%`;
        blobRef.current.style.transform = `translate(calc(-50% + ${fx + mx * 10}px), calc(-50% + ${fy - my * 8}px)) scale(${isActive ? 1.1 : 1})`;
      }
      if (innerRef.current) {
        innerRef.current.style.borderRadius = `${e}% ${100-e}% ${h}% ${100-h}% / ${g}% ${f}% ${100-f}% ${100-g}%`;
        innerRef.current.style.transform = `rotate(${time * (isActive ? 25 : 10)}deg)`;
      }
      if (hlRef.current) hlRef.current.style.background = `radial-gradient(ellipse 38% 30% at ${32 + mx * 16}% ${28 - my * 12}%, rgba(255,255,255,${isActive ? 0.95 : 0.82}) 0%, rgba(255,255,255,0.3) 35%, transparent 68%)`;
      if (pupilRef.current) pupilRef.current.style.transform = `translate(calc(-50% + ${mx * 12}px), calc(-50% + ${-my * 10}px))`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [isActive, mouseRef]);
  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 280, height: 280, transform: 'translate(-50%,-50%)', background: `radial-gradient(circle, rgba(255,255,255,${isActive ? 0.06 : 0.02}) 0%, transparent 60%)`, filter: 'blur(32px)', pointerEvents: 'none' }} />
      <div ref={blobRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 155, height: 155, overflow: 'hidden', background: 'radial-gradient(circle at 42% 38%, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 48%, rgba(0,0,0,0.2) 100%)', border: `1px solid rgba(255,255,255,${isActive ? 0.2 : 0.09})`, boxShadow: isActive ? '0 0 70px rgba(255,255,255,0.1), inset 0 -20px 40px rgba(0,0,0,0.32)' : '0 0 25px rgba(255,255,255,0.04), inset 0 -14px 28px rgba(0,0,0,0.24)', willChange: 'transform, border-radius', transition: 'box-shadow 0.6s ease' }}>
        <div ref={hlRef} style={{ position: 'absolute', inset: 0 }} />
        <div ref={innerRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 75, height: 75, marginLeft: -37, marginTop: -37, border: `0.7px solid rgba(255,255,255,${isActive ? 0.25 : 0.1})`, willChange: 'transform, border-radius', transition: 'border-color 0.6s ease' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 88%, rgba(0,0,0,0.28) 0%, transparent 50%)' }} />
      </div>
      <div ref={pupilRef} style={{ position: 'absolute', top: '50%', left: '50%', width: isActive ? 18 : 12, height: isActive ? 18 : 12, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', boxShadow: `0 0 ${isActive ? 16 : 8}px rgba(255,255,255,0.8)`, willChange: 'transform', transition: 'width 0.4s ease, height 0.4s ease', pointerEvents: 'none' }} />
    </div>
  );
};

// 05 Stack — layered planes
const LAYER_COUNT = 6;
const OrbSoftwareDev = ({ isActive }) => {
  const { wrapRef, mouseRef, onMove, onLeave } = useMouseTrack();
  const layerRefs = useRef([]); const groupRef = useRef(null);
  const layers = Array.from({ length: LAYER_COUNT }, (_, i) => ({ w: 130 - i * 12, h: 4 + (i % 2) * 2, y: (i - LAYER_COUNT / 2) * 22, opacity: 0.06 + (LAYER_COUNT - i) * 0.08, speed: 0.15 + i * 0.04, ph: i * 0.55 }));
  useEffect(() => {
    let raf; const ph = Math.random() * Math.PI * 2;
    const tick = (t) => {
      const time = t * 0.001; const { x: mx, y: my } = mouseRef.current;
      const rotY = time * (isActive ? 0.22 : 0.08) + mx * 0.5; const rotX = -0.18 + my * 0.2;
      if (groupRef.current) groupRef.current.style.transform = `translateY(${Math.sin(time * 0.6 + ph) * 14}px) rotateX(${rotX}rad) rotateY(${rotY}rad)`;
      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        const l = layers[i];
        el.style.transform = `translateY(${Math.sin(time * l.speed + l.ph + ph) * 4}px)`;
        el.style.opacity = Math.min(1, l.opacity * (isActive ? 1.8 : 1));
        el.style.boxShadow = (isActive && i < 3) ? `0 0 ${10 - i * 2}px rgba(255,255,255,${0.3 - i * 0.08})` : 'none';
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [isActive, mouseRef, layers]);
  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', perspective: '650px' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 280, height: 220, transform: 'translate(-50%,-50%)', background: `radial-gradient(ellipse, rgba(255,255,255,${isActive ? 0.055 : 0.018}) 0%, transparent 65%)`, filter: 'blur(28px)', pointerEvents: 'none' }} />
      <div ref={groupRef} style={{ position: 'absolute', top: '50%', left: '50%', transformStyle: 'preserve-3d', willChange: 'transform' }}>
        {layers.map((layer, i) => (
          <div key={i} ref={el => layerRefs.current[i] = el} style={{ position: 'absolute', left: -layer.w / 2, top: layer.y - layer.h / 2, width: layer.w, height: layer.h, background: `rgba(255,255,255,${layer.opacity})`, border: `0.5px solid rgba(255,255,255,${layer.opacity * 1.5})`, willChange: 'transform, opacity, box-shadow', transition: 'box-shadow 0.4s ease, opacity 0.4s ease' }}>
            {i % 2 === 0 && <div style={{ position: 'absolute', left: '15%', top: '50%', width: '25%', height: '1px', background: `rgba(255,255,255,${isActive ? 0.5 : 0.2})`, transform: 'translateY(-50%)' }} />}
            {i % 3 === 0 && <div style={{ position: 'absolute', right: '18%', top: '50%', width: '18%', height: '1px', background: `rgba(255,255,255,${isActive ? 0.4 : 0.15})`, transform: 'translateY(-50%)' }} />}
          </div>
        ))}
        <div style={{ position: 'absolute', left: -0.5, top: -60, width: 1, height: 120, background: `rgba(255,255,255,${isActive ? 0.12 : 0.04})` }} />
        <div style={{ position: 'absolute', left: -60, top: -0.5, width: 120, height: 1, background: `rgba(255,255,255,${isActive ? 0.08 : 0.03})` }} />
      </div>
    </div>
  );
};

// Route geo string → orb component
const OrbByGeo = ({ geo, isActive }) => {
  const map = { diamond: OrbBrandIdentity, torus: OrbWebDev, ico: OrbSocialMedia, dodeca: OrbUIUX, box: OrbSoftwareDev };
  const C = map[geo] || OrbBrandIdentity;
  return <div style={{ position: 'absolute', inset: 0 }}><C isActive={isActive} /></div>;
};

// ─── UTILS ────────────────────────────────────────────────────────────────────
const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

// ─── BACK BUTTON ──────────────────────────────────────────────────────────────
const BackButton = ({ onBack }) => {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onBack} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: hov ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.3)', fontSize: '10px', letterSpacing: '0.35em', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', transition: 'color 0.3s ease' }}>
      <div style={{ width: hov ? '36px' : '20px', height: '1px', background: 'currentColor', transition: 'width 0.3s ease', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '-1px', top: '-3px', width: '6px', height: '6px', borderBottom: '1px solid currentColor', borderLeft: '1px solid currentColor', transform: 'rotate(45deg)' }} />
      </div>
      BACK TO SERVICES
    </button>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────
const ServiceHero = ({ service, onJump }) => {
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t); }, []);

  const jumps = [
    { label: 'Overview',     id: SECTION_IDS.overview     },
    { label: 'Capabilities', id: SECTION_IDS.capabilities },
    { label: 'Process',      id: SECTION_IDS.process      },
    { label: 'Results',      id: SECTION_IDS.metrics      },
    { label: 'Work',         id: SECTION_IDS.caseStudy    },
  ];

  return (
    <div style={{ position: 'relative', minHeight: '88vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden', background: '#000' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none' }}>
        {[...Array(10)].map((_, i) => <div key={i} style={{ position: 'absolute', top: 0, bottom: 0, left: `${i * 10}%`, width: '1px', background: '#fff' }} />)}
      </div>
      <div style={{ position: 'absolute', top: '50%', right: '-2%', transform: 'translateY(-50%)', fontSize: 'clamp(140px, 20vw, 300px)', fontWeight: 100, fontFamily: FONT, color: 'rgba(255,255,255,0.022)', letterSpacing: '-0.04em', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>{service.code}</div>
      <div style={{ position: 'absolute', top: '28%', left: '36%', width: '58vw', height: '58vw', background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 65%)', borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1400px', margin: '0 auto', padding: '0 48px 80px' }}>
        {/* Meta */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '48px', opacity: on ? 1 : 0, transform: on ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.7s ease 0.1s' }}>
          <span style={{ fontSize: '10px', letterSpacing: '0.45em', color: 'rgba(255,255,255,0.25)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase' }}>Discipline {service.id}</span>
          <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.35em', color: 'rgba(255,255,255,0.18)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase' }}>{service.code}</span>
        </div>

        {/* Giant title — same treatment as OUR PHILOSOPHY: weight 100, shimmer gradient, cinematic enter */}
        <h1 style={{
          fontSize: 'clamp(52px, 9vw, 130px)', fontWeight: 100, letterSpacing: '-0.02em',
          fontFamily: FONT, lineHeight: 0.9, marginBottom: '40px',
          background: 'linear-gradient(135deg, #ffffff 0%, #a3a3a3 40%, #ffffff 70%, #4f4f4f 100%)',
          backgroundSize: '200% 100%', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent',
          animation: on ? 'sp-cinematic 1.5s cubic-bezier(0.16,1,0.3,1) 0.2s both, sp-shimmer 8s linear infinite' : 'none',
        }}>{service.name}</h1>

        {/* Hero line */}
        <div style={{ maxWidth: '640px', opacity: on ? 1 : 0, transform: on ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.9s ease 0.45s' }}>
          <div style={{ width: '100px', height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.6), transparent)', marginBottom: '24px' }} />
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 20px)', lineHeight: 1.85, color: 'rgba(200,200,200,0.85)', fontFamily: FONT, fontWeight: 300, letterSpacing: '0.02em', fontStyle: 'italic' }}>{service.heroLine}</p>
        </div>

        {/* Stat + jump nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '56px', flexWrap: 'wrap', gap: '32px', opacity: on ? 1 : 0, transform: on ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease 0.65s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
            <div>
              <div style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 100, fontFamily: FONT, letterSpacing: '-0.02em', color: '#fff', marginBottom: '4px' }}>{service.stat.val}</div>
              <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase' }}>{service.stat.label}</div>
            </div>
            <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.15), transparent)' }} />
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontFamily: FONT, fontWeight: 300, letterSpacing: '0.04em', lineHeight: 1.8 }}>{service.deliverables.join(' · ')}</div>
          </div>
          {/* Section jump links */}
          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            {jumps.map(j => <JumpLink key={j.id} label={j.label} onClick={() => onJump(j.id)} />)}
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)' }} />
    </div>
  );
};

const JumpLink = ({ label, onClick }) => {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: '10px', letterSpacing: '0.32em', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', color: hov ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.28)', transition: 'color 0.3s ease', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '5px' }}>
      {label}
      <div style={{ height: '1px', width: hov ? '100%' : '0%', background: 'rgba(255,255,255,0.4)', transition: 'width 0.3s ease' }} />
    </button>
  );
};

// ─── OVERVIEW ─────────────────────────────────────────────────────────────────
const ServiceOverview = ({ service }) => {
  const [ref, inView] = useInView(0.15);
  return (
    <div id={SECTION_IDS.overview} style={{ padding: '120px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', scrollMarginTop: '80px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0 80px', alignItems: 'start' }}>
        <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.25)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '24px' }}>Overview</div>
          <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
        </div>
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(28px)', transition: 'all 0.9s ease 0.15s' }}>
          <p style={{ fontSize: 'clamp(17px, 1.8vw, 22px)', lineHeight: 1.85, color: 'rgba(210,210,210,0.82)', fontFamily: FONT, fontWeight: 300, letterSpacing: '0.01em' }}>{service.overview}</p>
        </div>
      </div>
    </div>
  );
};

// ─── CAPABILITY SECTION — 3-col with orb ─────────────────────────────────────
const CapabilitySection = ({ section, index }) => {
  const [ref, inView] = useInView(0.08);
  const [hov, setHov]   = useState(false);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: isEven ? '340px 1fr 1.4fr' : '1.4fr 1fr 340px',
        gap: 0, borderBottom: '1px solid rgba(255,255,255,0.05)',
        minHeight: '320px',
        background: hov ? 'rgba(255,255,255,0.012)' : 'transparent',
        transition: 'background 0.5s ease, opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${index * 0.06}s`,
      }}
    >
      {/* ORB column */}
      <div style={{ position: 'relative', order: isEven ? 0 : 2, borderRight: isEven ? '1px solid rgba(255,255,255,0.05)' : 'none', borderLeft: isEven ? 'none' : '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
        <OrbByGeo geo={section.geo} isActive={hov} />
        {/* dim code label */}
        <div style={{ position: 'absolute', top: '20px', left: '22px', fontSize: '9px', letterSpacing: '0.35em', color: 'rgba(255,255,255,0.15)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase' }}>{section.label}</div>
      </div>

      {/* LABEL column */}
      <div style={{ order: 1, padding: '56px 48px', borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.22)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '20px' }}>{section.label}</div>
        <h3 style={{ fontSize: 'clamp(20px, 2.2vw, 32px)', fontWeight: 100, letterSpacing: '0.01em', fontFamily: FONT, lineHeight: 1.15, color: hov ? '#ffffff' : 'rgba(255,255,255,0.82)', transition: 'color 0.4s ease', marginBottom: '28px' }}>{section.title}</h3>
        <div style={{ width: hov ? '52px' : '24px', height: '1px', background: 'rgba(255,255,255,0.28)', transition: 'width 0.4s ease' }} />
      </div>

      {/* BODY column */}
      <div style={{ order: isEven ? 2 : 0, padding: '56px 52px', display: 'flex', alignItems: 'center' }}>
        <p style={{ fontSize: '14px', lineHeight: 1.95, color: 'rgba(165,165,165,0.78)', fontFamily: FONT, fontWeight: 300, letterSpacing: '0.025em' }}>{section.body}</p>
      </div>
    </div>
  );
};

// ─── PROCESS ──────────────────────────────────────────────────────────────────
const ProcessSection = ({ service }) => {
  const [ref, inView] = useInView(0.1);
  return (
    <div id={SECTION_IDS.process} style={{ padding: '120px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', scrollMarginTop: '80px' }}>
      <div ref={ref} style={{ marginBottom: '72px', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.25)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '16px' }}>Process</div>
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 100, letterSpacing: '-0.02em', fontFamily: FONT, color: '#ffffff' }}>HOW WE WORK</h2>
      </div>
      {service.process.map((step, i) => <ProcessStep key={step.n} step={step} index={i} />)}
    </div>
  );
};
const ProcessStep = ({ step, index }) => {
  const [ref, inView] = useInView(0.2);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: 'grid', gridTemplateColumns: '80px 1fr 2fr', padding: '32px 0', borderTop: '1px solid rgba(255,255,255,0.05)', gap: '0 40px', alignItems: 'center', background: hov ? 'rgba(255,255,255,0.012)' : 'transparent', transition: 'background 0.4s ease, opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1)', opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(-20px)', transitionDelay: `${index * 0.07}s` }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.18)', fontFamily: FONT, fontWeight: 300 }}>{step.n}</div>
      <div style={{ fontSize: '12px', letterSpacing: '0.28em', color: hov ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.5)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', transition: 'color 0.4s ease' }}>{step.step}</div>
      <div style={{ fontSize: '13px', color: 'rgba(150,150,150,0.7)', fontFamily: FONT, fontWeight: 300, lineHeight: 1.7, letterSpacing: '0.02em' }}>{step.detail}</div>
    </div>
  );
};

// ─── METRICS ──────────────────────────────────────────────────────────────────
const MetricsSection = ({ service }) => {
  const [ref, inView] = useInView(0.1);
  return (
    <div id={SECTION_IDS.metrics} style={{ padding: '120px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.008)', scrollMarginTop: '80px' }}>
      <div ref={ref} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
        {service.metrics.map((m, i) => (
          <div key={i} style={{ padding: '0 40px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(28px)', transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s` }}>
            <div style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 100, fontFamily: FONT, color: '#ffffff', letterSpacing: '-0.02em', marginBottom: '8px' }}>{m.val}</div>
            <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.35)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', lineHeight: 1.6 }}>{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── CASE STUDY ───────────────────────────────────────────────────────────────
const CaseStudySection = ({ service }) => {
  const [ref, inView] = useInView(0.15);
  const [hov, setHov] = useState(false);
  return (
    <div id={SECTION_IDS.caseStudy} style={{ padding: '120px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', scrollMarginTop: '80px' }}>
      <div ref={ref} style={{ marginBottom: '56px', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.25)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase' }}>Featured Work</div>
      </div>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: `1px solid ${hov ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)'}`, borderRadius: '2px', overflow: 'hidden', background: hov ? 'rgba(255,255,255,0.02)' : 'transparent', transition: 'all 0.6s ease', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)' }}>
        <div style={{ padding: '64px 56px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.4em', color: 'rgba(255,255,255,0.22)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '20px' }}>{service.caseStudy.category}</div>
          <h3 style={{ fontSize: 'clamp(36px, 4vw, 64px)', fontWeight: 100, letterSpacing: '0.04em', fontFamily: FONT, background: 'linear-gradient(135deg, #ffffff 0%, #a3a3a3 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>{service.caseStudy.client}</h3>
        </div>
        <div style={{ padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '15px', lineHeight: 1.85, color: 'rgba(170,170,170,0.78)', fontFamily: FONT, fontWeight: 300, letterSpacing: '0.02em', marginBottom: '40px' }}>{service.caseStudy.result}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontSize: '10px', letterSpacing: '0.32em', color: hov ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.22)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', transition: 'color 0.4s ease' }}>VIEW FULL CASE</span>
            <div style={{ width: hov ? '44px' : '20px', height: '1px', background: 'rgba(255,255,255,0.3)', transition: 'width 0.4s ease', position: 'relative' }}>
              <div style={{ position: 'absolute', right: '-1px', top: '-3px', width: '6px', height: '6px', borderTop: '1px solid rgba(255,255,255,0.3)', borderRight: '1px solid rgba(255,255,255,0.3)', transform: 'rotate(45deg)' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DELIVERABLES ─────────────────────────────────────────────────────────────
const DeliverablesSection = ({ service }) => {
  const [ref, inView] = useInView(0.15);
  return (
    <div id={SECTION_IDS.deliverables} style={{ padding: '120px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', scrollMarginTop: '80px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 80px', alignItems: 'start' }}>
        <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.25)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '24px' }}>Deliverables</div>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', fontWeight: 100, letterSpacing: '-0.01em', fontFamily: FONT, color: '#ffffff', lineHeight: 1.1, marginBottom: '32px' }}>WHAT YOU<br />RECEIVE</h2>
        </div>
        <div>{service.deliverables.map((d, i) => <DeliverableRow key={d} label={d} index={i} />)}</div>
      </div>
    </div>
  );
};
const DeliverableRow = ({ label, index }) => {
  const [ref, inView] = useInView(0.2);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(20px)', transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.07}s` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: hov ? '#fff' : 'rgba(255,255,255,0.2)', transition: 'background 0.3s ease' }} />
        <span style={{ fontSize: '14px', letterSpacing: '0.12em', color: hov ? '#fff' : 'rgba(200,200,200,0.65)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', transition: 'color 0.3s ease' }}>{label}</span>
      </div>
      <div style={{ width: hov ? '20px' : '10px', height: '1px', background: hov ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.12)', transition: 'all 0.3s ease' }} />
    </div>
  );
};

// ─── CTA ──────────────────────────────────────────────────────────────────────
const ServiceCTA = () => {
  const [ref, inView] = useInView(0.2);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{ padding: '140px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s ease 0.1s' }}>
      <div style={{ fontSize: '10px', letterSpacing: '0.48em', color: 'rgba(255,255,255,0.22)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '32px' }}>Commission This Discipline</div>
      <h2 style={{ fontSize: 'clamp(40px, 7vw, 100px)', fontWeight: 100, letterSpacing: '-0.025em', fontFamily: FONT, lineHeight: 0.92, marginBottom: '48px', background: 'linear-gradient(135deg, #ffffff 0%, #a3a3a3 40%, #ffffff 70%, #4f4f4f 100%)', backgroundSize: '200% 100%', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent', animation: inView ? 'sp-shimmer 9s linear infinite' : 'none' }}>LET'S BUILD<br />SOMETHING<br />EXTRAORDINARY</h2>
      <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'rgba(160,160,160,0.65)', fontFamily: FONT, fontWeight: 300, maxWidth: '420px', marginBottom: '56px', letterSpacing: '0.02em' }}>Every engagement begins with a single conversation. Tell us what you're building and we'll tell you how we'd approach it.</p>
      <a href="#contact" onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '18px', padding: '20px 52px', border: `1px solid ${hov ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.18)'}`, borderRadius: '2px', background: hov ? 'rgba(255,255,255,0.05)' : 'transparent', color: hov ? '#fff' : 'rgba(255,255,255,0.65)', fontSize: '11px', letterSpacing: '0.32em', fontFamily: FONT, fontWeight: 300, textDecoration: 'none', textTransform: 'uppercase', transition: 'all 0.45s cubic-bezier(0.4,0,0.2,1)', boxShadow: hov ? '0 0 60px rgba(255,255,255,0.06)' : 'none' }}>
        BEGIN A PROJECT
        <span style={{ fontSize: '20px', fontWeight: 100, opacity: 0.6, display: 'inline-block', transition: 'transform 0.3s ease', transform: hov ? 'translateX(4px)' : 'translateX(0)' }}>→</span>
      </a>
      <div style={{ fontSize: '10px', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.18)', fontFamily: FONT, fontWeight: 300, marginTop: '16px' }}>Average response within 24 hours</div>
    </div>
  );
};

// ─── SIBLING NAV ──────────────────────────────────────────────────────────────
const SiblingNav = ({ currentId, onNavigate }) => {
  const [ref, inView] = useInView(0.1);
  const others = services.filter(s => s.id !== currentId);
  return (
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '80px 0' }}>
      <div ref={ref} style={{ marginBottom: '48px', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.6s ease' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.22)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase' }}>Other Disciplines</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' }}>
        {others.map((s, i) => {
          const [hov, setHov] = useState(false);
          const [sRef, sInView] = useInView(0.1);
          return (
            <div key={s.id} ref={sRef} onClick={() => onNavigate(s.id)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
              style={{ padding: '32px 28px', cursor: 'pointer', border: `1px solid ${hov ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)'}`, background: hov ? s.gradient : 'transparent', transition: 'all 0.5s ease', opacity: sInView ? 1 : 0, transform: sInView ? 'translateY(0)' : 'translateY(24px)', transitionDelay: `${i * 0.07}s` }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.35em', color: 'rgba(255,255,255,0.2)', fontFamily: FONT, fontWeight: 300, marginBottom: '16px' }}>{s.id}</div>
              <div style={{ fontSize: 'clamp(12px, 1.2vw, 15px)', letterSpacing: '0.12em', color: hov ? '#fff' : 'rgba(255,255,255,0.55)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', lineHeight: 1.3, marginBottom: '16px', transition: 'color 0.4s ease' }}>{s.name}</div>
              <div style={{ width: hov ? '32px' : '16px', height: '1px', background: 'rgba(255,255,255,0.25)', transition: 'width 0.4s ease' }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── STICKY NAV SECTION JUMPER ────────────────────────────────────────────────
const StickyNavBtn = ({ label, sectionId }) => {
  const [hov, setHov] = useState(false);
  const jump = () => { const el = document.getElementById(sectionId); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <button onClick={jump} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', letterSpacing: '0.28em', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', color: hov ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.28)', transition: 'color 0.3s ease', padding: 0 }}>
      {label}
    </button>
  );
};

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
const ServicePage = ({ serviceId, onBack, onNavigate, initialSectionId }) => {
  const service = services.find(s => s.id === serviceId) || services[0];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (initialSectionId) {
      // Page renders first, then scroll to section
      const t = setTimeout(() => scrollToSection(initialSectionId), 250);
      return () => clearTimeout(t);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [serviceId, initialSectionId]);

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', position: 'relative' }}>
      {/* Keyframes */}
      <style>{`
        @keyframes sp-shimmer { 0% { background-position: 200% center; } 100% { background-position: -200% center; } }
        @keyframes sp-cinematic { 0% { opacity: 0; transform: translateY(40px) scale(0.9); filter: blur(10px); } 50% { opacity: 0.6; transform: translateY(15px) scale(0.95); filter: blur(4px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px); } }
      `}</style>

      {/* Fixed grid */}
      <div style={{ position: 'fixed', inset: 0, opacity: 0.02, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(10)].map((_, i) => <div key={i} style={{ position: 'absolute', top: 0, bottom: 0, left: `${i * 10}%`, width: '1px', background: '#fff' }} />)}
      </div>
      {/* Noise grain */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.4, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")` }} />

      {/* Sticky nav */}
      <div style={{ position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <BackButton onBack={onBack} />
          <div style={{ display: 'flex', gap: '32px' }}>
            {[['Overview', SECTION_IDS.overview], ['Capabilities', SECTION_IDS.capabilities], ['Process', SECTION_IDS.process], ['Results', SECTION_IDS.metrics]].map(([label, id]) => (
              <StickyNavBtn key={id} label={label} sectionId={id} />
            ))}
          </div>
          <a href="#contact" onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.85)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
            style={{ fontSize: '10px', letterSpacing: '0.32em', color: 'rgba(255,255,255,0.4)', fontFamily: FONT, fontWeight: 300, textDecoration: 'none', textTransform: 'uppercase', transition: 'color 0.3s ease' }}>BEGIN PROJECT →</a>
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <ServiceHero service={service} onJump={scrollToSection} />

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <ServiceOverview service={service} />

          {/* Capabilities with orbs */}
          <div id={SECTION_IDS.capabilities} style={{ scrollMarginTop: '80px' }}>
            <CapabilityHeader />
            {service.sections.map((section, i) => <CapabilitySection key={section.label} section={section} index={i} />)}
          </div>

          <ProcessSection service={service} />
          <MetricsSection service={service} />
          <CaseStudySection service={service} />
          <DeliverablesSection service={service} />
          <ServiceCTA />
        </div>

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <SiblingNav currentId={service.id} onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
};

const CapabilityHeader = () => {
  const [ref, inView] = useInView(0.15);
  return (
    <div ref={ref} style={{ padding: '120px 0 0', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
      <div style={{ fontSize: '10px', letterSpacing: '0.42em', color: 'rgba(255,255,255,0.25)', fontFamily: FONT, fontWeight: 300, textTransform: 'uppercase', marginBottom: '16px' }}>Capabilities</div>
      <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 100, letterSpacing: '-0.02em', fontFamily: FONT, color: '#ffffff', marginBottom: '64px' }}>WHAT WE DO</h2>
    </div>
  );
};

export { services };
export default ServicePage;