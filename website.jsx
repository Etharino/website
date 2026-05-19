import { useState } from "react";

const TABS = [
  { id: "home", label: "Home" },
  { id: "novel", label: "Novel Connection" },
  { id: "bio", label: "Bio Connection" },
  { id: "action", label: "Your Action" },
  { id: "acronyms", label: "Acronyms" },
  { id: "notes", label: "Speaker Notes" },
  { id: "flowchart", label: "Flowchart & Q&A" },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --teal: #0b4f6c;
    --teal-mid: #1a7fa8;
    --teal-light: #3ab4dc;
    --teal-pale: #e3f4fb;
    --coral: #e05a3a;
    --gold: #f0b429;
    --cream: #fafaf7;
    --dark: #0a1f2e;
    --mid: #2a4a5e;
    --soft: #668fa3;
  }
  body { font-family: 'DM Sans', sans-serif; }
  .app { background: var(--cream); min-height: 100vh; color: var(--dark); }

  /* NAV */
  .nav { background: var(--dark); position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 24px rgba(0,0,0,0.4); }
  .nav-inner { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; }
  .nav-brand { font-family: 'Fraunces', serif; font-weight: 900; font-size: 1.05rem; color: var(--gold); padding: 1rem 1.5rem; border-right: 1px solid rgba(255,255,255,0.1); flex-shrink: 0; letter-spacing: 0.04em; }
  .nav-tab { color: rgba(255,255,255,0.55); padding: 1rem 1.25rem; cursor: pointer; font-size: 0.85rem; font-weight: 500; border-bottom: 3px solid transparent; transition: all 0.2s; background: none; border-top: none; border-left: none; border-right: none; font-family: 'DM Sans', sans-serif; white-space: nowrap; }
  .nav-tab:hover { color: white; }
  .nav-tab.active { color: var(--gold); border-bottom: 3px solid var(--gold); }

  /* PAGE ANIMATION */
  .page { animation: fadeUp 0.35s ease both; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

  /* ===== HOME PAGE ===== */
  .home-hero { background: linear-gradient(135deg, var(--dark) 0%, var(--teal) 60%, var(--teal-mid) 100%); padding: 5rem 2rem 4rem; text-align: center; color: white; position: relative; overflow: hidden; }
  .home-hero::before { content: ''; position: absolute; inset: 0; background-image: radial-gradient(ellipse at 20% 50%, rgba(58,180,220,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(240,180,41,0.1) 0%, transparent 50%); }
  .home-hero-badge { display: inline-block; background: var(--gold); color: var(--dark); font-weight: 700; font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.4rem 1.1rem; border-radius: 999px; margin-bottom: 1.75rem; }
  .home-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(2.4rem, 6vw, 4.2rem); font-weight: 900; line-height: 1.1; max-width: 780px; margin: 0 auto 1.25rem; }
  .home-hero-sub { font-size: 1.1rem; color: rgba(255,255,255,0.78); max-width: 580px; margin: 0 auto; line-height: 1.75; }
  .home-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; max-width: 800px; margin: 3rem auto 0; }
  @media (max-width: 600px) { .home-stats { grid-template-columns: 1fr; } }
  .stat-chip { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(6px); border-radius: 16px; padding: 1.5rem 1rem; text-align: center; }
  .stat-chip-num { font-family: 'Fraunces', serif; font-size: 2.2rem; font-weight: 900; color: var(--gold); }
  .stat-chip p { font-size: 0.82rem; color: rgba(255,255,255,0.7); margin-top: 0.3rem; line-height: 1.45; }

  .home-body { max-width: 1000px; margin: 0 auto; padding: 4rem 2rem; }
  .section-tag { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--teal-mid); margin-bottom: 0.6rem; }
  .section-title { font-family: 'Fraunces', serif; font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 900; color: var(--dark); margin-bottom: 1.25rem; line-height: 1.2; }

  .personal-statement { background: var(--dark); color: white; border-radius: 24px; padding: 2.5rem 3rem; position: relative; overflow: hidden; margin-bottom: 3rem; }
  .personal-statement::before { content: '"'; font-family: 'Fraunces', serif; font-size: 12rem; color: var(--teal-light); opacity: 0.15; position: absolute; top: -2rem; left: 1rem; line-height: 1; }
  .personal-statement p { font-size: 1.1rem; line-height: 1.85; color: rgba(255,255,255,0.88); max-width: 660px; position: relative; z-index: 1; }
  .personal-statement .sig { margin-top: 1.25rem; font-size: 0.85rem; color: var(--gold); font-weight: 600; }

  .faq-section { background: white; border-radius: 24px; padding: 2.5rem; box-shadow: 0 4px 28px rgba(11,79,108,0.07); margin-bottom: 3rem; border: 1px solid rgba(11,79,108,0.08); }
  .faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem; }
  @media (max-width: 640px) { .faq-grid { grid-template-columns: 1fr; } }
  .faq-item { background: var(--teal-pale); border-radius: 14px; padding: 1.25rem; border-left: 4px solid var(--teal-mid); }
  .faq-item .q { font-weight: 700; font-size: 0.9rem; color: var(--teal); margin-bottom: 0.5rem; }
  .faq-item .a { font-size: 0.87rem; color: var(--mid); line-height: 1.6; }

  .sdg-target-banner { background: linear-gradient(135deg, var(--teal) 0%, var(--teal-mid) 100%); color: white; border-radius: 20px; padding: 2rem 2.5rem; display: flex; align-items: center; gap: 2rem; }
  @media (max-width: 600px) { .sdg-target-banner { flex-direction: column; text-align: center; } }
  .sdg-target-banner .num { font-family: 'Fraunces', serif; font-size: 4rem; font-weight: 900; color: var(--gold); flex-shrink: 0; line-height: 1; }
  .sdg-target-banner p { line-height: 1.75; color: rgba(255,255,255,0.88); font-size: 0.95rem; }

  /* ===== NOVEL PAGE ===== */
  .novel-hero { background: linear-gradient(160deg, #1a0a2e 0%, #2d1b5e 50%, var(--teal) 100%); padding: 4.5rem 2rem 3.5rem; text-align: center; color: white; }
  .novel-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; margin-bottom: 0.75rem; }
  .novel-hero-subtitle { font-family: 'Fraunces', serif; font-style: italic; font-size: 1.15rem; color: rgba(255,255,255,0.65); margin-bottom: 1.5rem; }
  .novel-hero p { color: rgba(255,255,255,0.75); max-width: 580px; margin: 0 auto; line-height: 1.7; }
  .novel-body { max-width: 1050px; margin: 0 auto; padding: 4rem 2rem; }
  .facts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.25rem; margin-top: 2rem; }
  .fact-card { background: white; border-radius: 18px; padding: 1.75rem; box-shadow: 0 4px 20px rgba(11,79,108,0.08); border: 1px solid rgba(11,79,108,0.08); position: relative; overflow: hidden; }
  .fact-card::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 4px; }
  .fact-card.story::after { background: linear-gradient(90deg, #2d1b5e, var(--teal-mid)); }
  .fact-card.connect::after { background: linear-gradient(90deg, var(--coral), var(--gold)); }
  .fact-num { font-family: 'Fraunces', serif; font-size: 2rem; font-weight: 900; color: var(--teal-pale); position: absolute; top: 1rem; right: 1.25rem; line-height: 1; }
  .fact-card h4 { font-family: 'Fraunces', serif; font-size: 1.05rem; color: var(--dark); margin-bottom: 0.6rem; padding-right: 2rem; line-height: 1.3; }
  .fact-card p { font-size: 0.88rem; color: var(--mid); line-height: 1.7; }
  .fact-type { display: inline-block; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.2rem 0.65rem; border-radius: 999px; margin-bottom: 0.75rem; }
  .fact-type.story { background: rgba(45,27,94,0.1); color: #2d1b5e; }
  .fact-type.connect { background: rgba(224,90,58,0.1); color: var(--coral); }
  .novel-theme-box { background: var(--dark); color: white; border-radius: 20px; padding: 2.5rem; margin-top: 2.5rem; }
  .novel-theme-box h3 { font-family: 'Fraunces', serif; font-size: 1.5rem; color: var(--gold); margin-bottom: 1rem; }
  .novel-theme-box p { color: rgba(255,255,255,0.82); line-height: 1.8; font-size: 0.95rem; margin-bottom: 0.75rem; }

  /* ===== BIO PAGE ===== */
  .bio-hero { background: linear-gradient(135deg, #0a1e10 0%, #0d3f1e 60%, var(--teal) 100%); padding: 4.5rem 2rem 3.5rem; text-align: center; color: white; }
  .bio-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; margin-bottom: 0.5rem; }
  .bio-hero p { color: rgba(255,255,255,0.72); max-width: 560px; margin: 0.75rem auto 0; line-height: 1.7; }
  .bio-body { max-width: 1050px; margin: 0 auto; padding: 4rem 2rem; }
  .bio-profile { display: grid; grid-template-columns: 1fr 1.6fr; gap: 2.5rem; align-items: start; margin-bottom: 3rem; }
  @media (max-width: 700px) { .bio-profile { grid-template-columns: 1fr; } }
  .bio-photo-wrap { background: var(--dark); border-radius: 24px; overflow: hidden; aspect-ratio: 3/4; display: flex; align-items: center; justify-content: center; position: relative; }
  .bio-photo-placeholder { text-align: center; padding: 2rem; }
  .bio-photo-placeholder .icon { font-size: 5rem; margin-bottom: 1rem; }
  .bio-photo-placeholder p { color: rgba(255,255,255,0.5); font-size: 0.85rem; line-height: 1.6; }
  .bio-photo-label { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.85)); padding: 2rem 1.5rem 1.25rem; color: white; }
  .bio-photo-label h3 { font-family: 'Fraunces', serif; font-size: 1.5rem; font-weight: 900; }
  .bio-photo-label p { font-size: 0.82rem; color: rgba(255,255,255,0.7); margin-top: 0.2rem; }
  .bio-facts { display: flex; flex-direction: column; gap: 1rem; }
  .bio-fact { background: white; border-radius: 16px; padding: 1.4rem 1.5rem; box-shadow: 0 3px 18px rgba(11,79,108,0.07); border-left: 5px solid var(--teal-mid); display: flex; gap: 1rem; align-items: flex-start; }
  .bio-fact-icon { font-size: 1.6rem; flex-shrink: 0; margin-top: 0.1rem; }
  .bio-fact h4 { font-weight: 700; font-size: 0.92rem; color: var(--dark); margin-bottom: 0.3rem; }
  .bio-fact p { font-size: 0.86rem; color: var(--mid); line-height: 1.6; }
  .power-quote { background: linear-gradient(135deg, var(--teal) 0%, #1a3f5c 100%); border-radius: 20px; padding: 2.5rem 3rem; margin-bottom: 2.5rem; }
  .power-quote .qmark { font-family: 'Fraunces', serif; font-size: 6rem; color: var(--gold); line-height: 0.7; display: block; margin-bottom: 0.75rem; }
  .power-quote blockquote { font-family: 'Fraunces', serif; font-style: italic; font-size: 1.2rem; color: white; line-height: 1.65; margin-bottom: 1rem; }
  .power-quote cite { font-size: 0.85rem; color: var(--gold); font-weight: 600; font-style: normal; }
  .bio-timeline { margin-top: 1rem; }
  .bio-timeline h3 { font-family: 'Fraunces', serif; font-size: 1.4rem; color: var(--dark); margin-bottom: 1.25rem; }
  .btl-item { display: flex; gap: 1.25rem; padding: 1.1rem 1.25rem; background: white; border-radius: 14px; box-shadow: 0 2px 14px rgba(11,79,108,0.06); margin-bottom: 0.75rem; align-items: center; }
  .btl-year { font-family: 'Fraunces', serif; font-weight: 900; font-size: 1.1rem; color: var(--teal-mid); flex-shrink: 0; min-width: 3.5rem; }
  .btl-item p { font-size: 0.88rem; color: var(--mid); line-height: 1.6; }
  .bio-connection-box { background: var(--dark); color: white; border-radius: 20px; padding: 2.5rem; margin-top: 2.5rem; }
  .bio-connection-box h3 { font-family: 'Fraunces', serif; font-size: 1.5rem; color: var(--gold); margin-bottom: 1rem; }
  .bio-connection-box p { color: rgba(255,255,255,0.82); line-height: 1.8; font-size: 0.95rem; margin-bottom: 0.75rem; }

  /* ===== ACTION PAGE ===== */
  .action-hero { background: linear-gradient(135deg, var(--coral) 0%, #b03020 40%, var(--dark) 100%); padding: 4.5rem 2rem 3.5rem; text-align: center; color: white; }
  .action-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; margin-bottom: 0.75rem; }
  .action-hero p { color: rgba(255,255,255,0.78); max-width: 580px; margin: 0 auto; line-height: 1.7; }
  .action-body { max-width: 1050px; margin: 0 auto; padding: 4rem 2rem; }
  .action-intro { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.25rem; margin-bottom: 3rem; }
  @media (max-width: 680px) { .action-intro { grid-template-columns: 1fr; } }
  .impact-chip { background: var(--teal); color: white; border-radius: 16px; padding: 1.5rem; text-align: center; }
  .impact-chip .big { font-family: 'Fraunces', serif; font-size: 2.5rem; font-weight: 900; color: var(--gold); display: block; }
  .impact-chip p { font-size: 0.85rem; color: rgba(255,255,255,0.78); margin-top: 0.35rem; line-height: 1.45; }
  .action-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-bottom: 3rem; }
  .action-card { background: white; border-radius: 20px; padding: 2rem; box-shadow: 0 4px 22px rgba(11,79,108,0.08); border: 1px solid rgba(11,79,108,0.08); position: relative; }
  .action-card-num { font-family: 'Fraunces', serif; font-size: 3.5rem; font-weight: 900; color: var(--teal-pale); position: absolute; top: 0.75rem; right: 1.25rem; line-height: 1; }
  .action-icon { font-size: 2.2rem; margin-bottom: 0.85rem; }
  .action-card h3 { font-family: 'Fraunces', serif; font-size: 1.15rem; color: var(--dark); margin-bottom: 0.65rem; }
  .action-card p { font-size: 0.88rem; color: var(--mid); line-height: 1.75; margin-bottom: 0.85rem; }
  .action-card .impact-tag { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.75rem; font-weight: 700; color: var(--teal); background: var(--teal-pale); padding: 0.25rem 0.7rem; border-radius: 999px; }
  .pledge-section { background: linear-gradient(135deg, var(--dark) 0%, var(--teal) 100%); border-radius: 24px; padding: 3rem 2.5rem; text-align: center; color: white; }
  .pledge-section h2 { font-family: 'Fraunces', serif; font-size: 2rem; margin-bottom: 1rem; color: var(--gold); }
  .pledge-section p { color: rgba(255,255,255,0.82); line-height: 1.8; max-width: 620px; margin: 0 auto 2rem; font-size: 0.97rem; }
  .pledge-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-bottom: 1.5rem; }
  .pledge-pill { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22); color: white; padding: 0.55rem 1.1rem; border-radius: 999px; font-size: 0.85rem; font-weight: 500; }
  .pledge-quote { font-family: 'Fraunces', serif; font-style: italic; font-size: 1.1rem; color: rgba(255,255,255,0.7); }


  /* ===== ACRONYMS PAGE ===== */
  .acro-hero { background: linear-gradient(135deg, #1a0a2e 0%, var(--teal) 100%); padding: 4rem 2rem 3rem; text-align: center; color: white; }
  .acro-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 900; margin-bottom: 0.6rem; }
  .acro-hero p { color: rgba(255,255,255,0.72); max-width: 540px; margin: 0 auto; line-height: 1.65; font-size: 0.95rem; }
  .acro-body { max-width: 900px; margin: 0 auto; padding: 3.5rem 2rem; }
  .acro-card { background: white; border-radius: 18px; padding: 1.5rem 1.75rem; margin-bottom: 1rem; box-shadow: 0 3px 16px rgba(11,79,108,0.07); border: 1px solid rgba(11,79,108,0.08); display: flex; gap: 1.5rem; align-items: flex-start; }
  .acro-abbr { font-family: 'Fraunces', serif; font-size: 1.6rem; font-weight: 900; color: var(--teal-mid); flex-shrink: 0; min-width: 5.5rem; line-height: 1.1; }
  .acro-full { font-weight: 700; font-size: 0.97rem; color: var(--dark); margin-bottom: 0.3rem; }
  .acro-desc { font-size: 0.86rem; color: var(--mid); line-height: 1.6; }
  .acro-section-label { font-family: 'Fraunces', serif; font-size: 1.15rem; font-weight: 700; color: var(--teal); margin: 2rem 0 0.75rem; border-bottom: 2px solid var(--teal-pale); padding-bottom: 0.4rem; }

  /* ===== SPEAKER NOTES PAGE ===== */
  .notes-hero { background: linear-gradient(135deg, var(--dark) 0%, #1a3f2e 100%); padding: 4rem 2rem 3rem; text-align: center; color: white; }
  .notes-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 900; margin-bottom: 0.6rem; }
  .notes-hero p { color: rgba(255,255,255,0.7); max-width: 560px; margin: 0 auto; line-height: 1.65; font-size: 0.95rem; }
  .notes-body { max-width: 860px; margin: 0 auto; padding: 3.5rem 2rem; }
  .note-card { background: white; border-radius: 18px; margin-bottom: 1.25rem; box-shadow: 0 3px 16px rgba(11,79,108,0.07); border: 1px solid rgba(11,79,108,0.08); overflow: hidden; }
  .note-header { padding: 1.25rem 1.5rem; display: flex; align-items: center; gap: 1rem; cursor: pointer; user-select: none; }
  .note-header:hover { background: var(--teal-pale); }
  .note-step { background: var(--teal); color: white; font-family: 'Fraunces', serif; font-weight: 900; font-size: 1rem; width: 2.2rem; height: 2.2rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .note-section-title { font-weight: 700; font-size: 0.97rem; color: var(--dark); flex: 1; }
  .note-time { font-size: 0.78rem; color: var(--soft); font-weight: 600; flex-shrink: 0; }
  .note-chevron { color: var(--soft); font-size: 0.8rem; transition: transform 0.2s; flex-shrink: 0; }
  .note-chevron.open { transform: rotate(180deg); }
  .note-body { padding: 0 1.5rem 1.5rem; border-top: 1px solid var(--teal-pale); }
  .note-script { background: var(--teal-pale); border-radius: 10px; padding: 1.1rem 1.25rem; margin: 1rem 0; font-size: 0.9rem; color: var(--dark); line-height: 1.75; white-space: pre-line; }
  .note-tips { margin-top: 0.75rem; }
  .note-tips h5 { font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--soft); margin-bottom: 0.5rem; }
  .tip-row { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .tip-pill { background: var(--dark); color: rgba(255,255,255,0.85); font-size: 0.77rem; padding: 0.25rem 0.7rem; border-radius: 999px; }
  .timing-bar { background: var(--dark); color: white; border-radius: 14px; padding: 1.25rem 1.75rem; display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; }
  .timing-bar h4 { font-family: 'Fraunces', serif; font-size: 1.1rem; color: var(--gold); }
  .timing-bar p { font-size: 0.82rem; color: rgba(255,255,255,0.55); margin-top: 0.2rem; }
  .timing-total { font-family: 'Fraunces', serif; font-size: 2rem; font-weight: 900; color: var(--gold); }

  /* ===== FLOWCHART + QA PAGE ===== */
  .fc-hero { background: linear-gradient(135deg, #2a1000 0%, var(--coral) 60%, var(--teal) 100%); padding: 4rem 2rem 3rem; text-align: center; color: white; }
  .fc-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 900; margin-bottom: 0.6rem; }
  .fc-hero p { color: rgba(255,255,255,0.75); max-width: 560px; margin: 0 auto; line-height: 1.65; font-size: 0.95rem; }
  .fc-body { max-width: 900px; margin: 0 auto; padding: 3.5rem 2rem; }
  .flowchart { display: flex; flex-direction: column; align-items: center; gap: 0; margin-bottom: 3rem; }
  .fc-node { background: white; border: 2px solid var(--teal-mid); border-radius: 14px; padding: 1rem 1.5rem; text-align: center; width: 100%; max-width: 560px; position: relative; box-shadow: 0 3px 14px rgba(11,79,108,0.1); }
  .fc-node.start { background: var(--teal); border-color: var(--teal); color: white; border-radius: 999px; padding: 0.85rem 2rem; }
  .fc-node.start h4 { color: white; }
  .fc-node.decision { background: var(--gold); border-color: var(--gold); border-radius: 0; transform: rotate(0deg); }
  .fc-node.decision h4 { color: var(--dark); }
  .fc-node.action { border-color: var(--teal-mid); background: var(--teal-pale); }
  .fc-node.result { border-color: var(--coral); background: #fff5f2; }
  .fc-node.end { background: var(--dark); border-color: var(--dark); border-radius: 999px; padding: 0.85rem 2rem; }
  .fc-node.end h4 { color: var(--gold); }
  .fc-node h4 { font-family: 'Fraunces', serif; font-size: 1rem; font-weight: 700; color: var(--dark); margin-bottom: 0.2rem; }
  .fc-node p { font-size: 0.8rem; color: var(--mid); line-height: 1.5; }
  .fc-node.action p { color: var(--teal); }
  .fc-arrow { display: flex; flex-direction: column; align-items: center; margin: 0.1rem 0; }
  .fc-arrow-line { width: 2px; height: 28px; background: var(--teal-mid); }
  .fc-arrow-head { width: 0; height: 0; border-left: 7px solid transparent; border-right: 7px solid transparent; border-top: 10px solid var(--teal-mid); }
  .fc-arrow-label { font-size: 0.72rem; font-weight: 700; color: var(--soft); letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 0.15rem; }
  .fc-split { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; width: 100%; max-width: 560px; }
  .fc-split-arrow { display: flex; flex-direction: column; align-items: center; }
  .qa-section { margin-top: 1rem; }
  .qa-section h2 { font-family: 'Fraunces', serif; font-size: 1.6rem; color: var(--dark); margin-bottom: 0.5rem; }
  .qa-section > p { font-size: 0.88rem; color: var(--soft); margin-bottom: 1.5rem; line-height: 1.6; }
  .qa-card { background: white; border-radius: 16px; padding: 1.4rem 1.5rem; margin-bottom: 1rem; box-shadow: 0 3px 14px rgba(11,79,108,0.07); border-left: 5px solid var(--coral); }
  .qa-q { font-weight: 700; font-size: 0.92rem; color: var(--dark); margin-bottom: 0.5rem; }
  .qa-a { font-size: 0.87rem; color: var(--mid); line-height: 1.7; }

  /* FOOTER */
  .footer { background: var(--dark); color: white; text-align: center; padding: 2.5rem 2rem; }
  .footer h3 { font-family: 'Fraunces', serif; font-size: 1.3rem; color: var(--gold); margin-bottom: 0.5rem; }
  .footer p { font-size: 0.85rem; color: rgba(255,255,255,0.5); line-height: 1.7; }
`;

const faqData = [
  { q: "What is SDG 3.3?", a: "It aims to end epidemics like AIDS, tuberculosis, malaria, and other communicable diseases by 2030." },
  { q: "Why do we need this?", a: "Many people die every year from diseases like malaria that we already know how to treat. The problem is not everyone has access to healthcare." },
  { q: "How many people are affected?", a: "Around 1.3 million people die from heart disease and cancer combined every single year." },
  { q: "How could a 7th grader help?", a: "You can volunteer at a nursing home, wash your hands properly, and tell people the facts about disease prevention." },
  { q: "Have I been affected?", a: "Probably. Most people have gotten the common cold or COVID-19 at some point in their life." },
  { q: "How do we eradicate diseases?", a: "We have to kill the pathogen completely and make sure it never comes back. That takes medicine, vaccines, and global teamwork." },
  { q: "Why is this important?", a: "People are dying from diseases that doctors already know how to cure. That is not a science problem. It is a fairness problem." },
  { q: "Where is this an issue?", a: "Everywhere. No country is totally safe from infectious disease, but poorer countries get hit the hardest." },
];

const novelFacts = [
  { type: "story", title: "Set After a Deadly Pandemic", text: "The Stand takes place after a superflu called Captain Trips wipes out most of humanity. It shows in a pretty disturbing way what can happen when a disease has nothing stopping it.", num: "01" },
  { type: "story", title: "Good vs. Evil Is the Main Theme", text: "After the plague, people have to choose between doing what is right or just looking out for themselves. That same choice comes up with disease: do we help each other or not.", num: "02" },
  { type: "story", title: "Frannie Goldsmith Changes a Lot", text: "At the start of the book Frannie is scared and pregnant with no idea what to do. By the end she has become someone people actually look up to. She never gives up on being a good person.", num: "03" },
  { type: "story", title: "Two Groups Form After the Plague", text: "Survivors end up in two groups. The Boulder Free Zone is based on cooperation and everyone having a say. Randall Flagg runs Las Vegas through fear. The book makes it pretty clear which one is better.", num: "04" },
  { type: "story", title: "Las Vegas Falls but Flagg Returns", text: "Las Vegas gets destroyed at the end which feels like justice. But then Flagg shows up again somewhere else. The point is that the fight against evil is never actually over, you just keep going.", num: "05" },
  { type: "connect", title: "Disease Does Not Pick Favorites", text: "Captain Trips kills rich people, poor people, leaders, and regular people all the same. That is a big part of SDG 3.3 too. Disease is a global problem and no country can just ignore it.", num: "06" },
  { type: "connect", title: "What Life Looks Like With No Healthcare", text: "The chaos in the book happens partly because all the hospitals and systems are gone. SDG 3.3 is about making sure real life never gets to that point by keeping healthcare available to everyone.", num: "07" },
  { type: "connect", title: "People Have to Work Together", text: "The Boulder Free Zone only works because everyone cooperates. Ending diseases like malaria and tuberculosis works the same way. You cannot do it if every country just handles it alone.", num: "08" },
  { type: "connect", title: "Reading It Makes You Want to Help", text: "After reading The Stand it is hard not to care more about stopping real diseases. Seeing what a full pandemic looks like in a story makes SDG 3.3 feel a lot more real and urgent.", num: "09" },
  { type: "connect", title: "Healthcare Systems Matter More Than You Think", text: "In the book, once the hospitals are gone even small problems start killing people. SDG 3.3 is focused on building and protecting those systems before that ever happens in real life.", num: "10" },
];

const bioFacts = [
  { icon: "🏥", title: "Director of NIAID for 38 Years", text: "Fauci became director of the National Institute of Allergy and Infectious Diseases in 1984. He stayed in that role for almost four decades, guiding the U.S. through some of the worst health crises in modern history." },
  { icon: "🔬", title: "Changed How We Treat HIV/AIDS", text: "Fauci led research that helped create antiretroviral therapy for HIV. Before that, an HIV diagnosis usually meant death. His work turned it into something people can live with, which saved a massive number of lives." },
  { icon: "🌍", title: "Responded to the Ebola Outbreak", text: "During the 2014 Ebola crisis in West Africa, Fauci helped coordinate the research and international response. He understood that diseases in other countries are not someone else's problem." },
  { icon: "😷", title: "Was the Main Public Health Voice for COVID-19", text: "During COVID-19, Fauci was on TV constantly telling people to wear masks, get vaccinated, and get tested. A lot of people did not like hearing it, but his advice helped slow the spread." },
  { icon: "🤝", title: "Pushed for Countries to Work Together", text: "Fauci always argued that fighting disease requires countries to cooperate. Viruses cross borders easily and one country cannot solve a global epidemic by itself. He spent his whole career proving that point." },
];

const bioTimeline = [
  { year: "1940", text: "Born December 24 in Brooklyn, New York." },
  { year: "1966", text: "Graduated from Cornell University Medical College." },
  { year: "1984", text: "Appointed director of NIAID under President Ronald Reagan." },
  { year: "1990s", text: "Led NIH research that produced antiretroviral treatments for HIV/AIDS." },
  { year: "2014", text: "Coordinated U.S. response to the West African Ebola epidemic." },
  { year: "2020-22", text: "Served as the nation's leading voice on COVID-19 public health policy." },
  { year: "2022", text: "Retired from government after 54 years of public service." },
];

const actionCards = [
  { icon: "🧼", num: "01", title: "Wash Your Hands the Right Way", text: "Most people do not wash their hands long enough. The right way is 20 seconds with soap. That one habit alone cuts the chance of spreading disease by a lot. Show your friends and family how to do it.", impact: "Cuts disease spread by up to 50%" },
  { icon: "🏥", num: "02", title: "Volunteer at a Nursing Home", text: "Older people are the most at risk from infections. Going to a nursing home to spend time with residents is something a middle schooler can actually do, and it makes a real difference to those people.", impact: "Helps the most vulnerable people" },
  { icon: "📢", num: "03", title: "Stop the Spread of Bad Information", text: "A lot of people believe false things about vaccines and disease. When you see someone sharing something wrong on social media, say something. Stick to sources like WHO and CDC.", impact: "Less misinformation, better decisions" },
  { icon: "💰", num: "04", title: "Raise Money for a Health Nonprofit", text: "You can do a bake sale or a fundraiser for groups like UNICEF or the Against Malaria Foundation. Even small amounts go directly to helping people get medicine and vaccines.", impact: "$10 buys malaria nets for 2 families" },
  { icon: "🎓", num: "05", title: "Make a Presentation or Social Media Post", text: "Most people have no idea what SDG 3.3 even is. Making a poster, a class presentation, or an Instagram post about it gets more people thinking about a problem that affects millions.", impact: "Awareness actually leads to change" },
  { icon: "💉", num: "06", title: "Keep Your Vaccines Up to Date", text: "When you get vaccinated you are not just protecting yourself. You are also protecting people around you who cannot get vaccinated for health reasons. It is one of the easiest things you can do.", impact: "Shields your whole community" },
];

function HomePage() {
  return (
    <div className="page">
      <div className="home-hero">
        <div className="home-hero-badge">UN Sustainable Development Goal 3, Target 3.3</div>
        <h1>End the Epidemics. Save the World.</h1>
        <p className="home-hero-sub">Millions of people die every year from diseases that are already treatable. The problem is not that we lack cures. It is that not everyone can get them.</p>
        <div className="home-stats">
          <div className="stat-chip">
            <div className="stat-chip-num">1.3M</div>
            <p>deaths per year from TB, a disease we can treat</p>
          </div>
          <div className="stat-chip">
            <div className="stat-chip-num">249M</div>
            <p>malaria cases reported globally per year</p>
          </div>
          <div className="stat-chip">
            <div className="stat-chip-num">2030</div>
            <p>UN deadline to end these epidemics</p>
          </div>
        </div>
      </div>

      <div className="home-body">
        <div className="section-tag">Why This Matters to Me</div>
        <div className="personal-statement">
          <p>I picked this cause because it made me angry when I found out how many people die from diseases we already have cures for. Tuberculosis has been treatable since the 1940s and it still kills over a million people a year. That is not because science failed. It is because the people dying did not have access to the medicine that would have saved them. That feels really wrong to me and I think it should feel wrong to everyone.</p>
          <div className="sig">: Ethan Vargas, Passion Project</div>
        </div>

        <div className="section-tag">Frequently Asked Questions</div>
        <div className="section-title" style={{marginBottom:"0.5rem"}}>What You Need to Know</div>
        <div className="faq-section">
          <p style={{color:"var(--soft)",fontSize:"0.9rem",lineHeight:"1.6",marginBottom:"1.25rem"}}>These are the questions I got asked the most when I was working on this project.</p>
          <div className="faq-grid">
            {faqData.map((item, i) => (
              <div className="faq-item" key={i}>
                <div className="q">Q: {item.q}</div>
                <div className="a">A: {item.a}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="sdg-target-banner">
          <div className="num">3.3</div>
          <div>
            <p style={{fontWeight:700, color:"var(--gold)", marginBottom:"0.4rem", fontSize:"1rem"}}>The Official UN Target</p>
            <p>"By 2030, end the epidemics of AIDS, tuberculosis, malaria and neglected tropical diseases and combat hepatitis, water-borne diseases and other communicable diseases."</p>
            <p style={{marginTop:"0.6rem",fontSize:"0.82rem",opacity:0.55}}>: United Nations Sustainable Development Goal 3</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NovelPage() {
  return (
    <div className="page">
      <div className="novel-hero">
        <div className="home-hero-badge" style={{background:"var(--gold)"}}>Novel Connection</div>
        <h1>The Stand</h1>
        <div className="novel-hero-subtitle">by Stephen King (1978)</div>
        <p>A dystopian epic about a deadly plague that ends civilization and what humanity chooses to rebuild from the rubble.</p>
      </div>
      <div className="novel-body">
        <div className="section-tag">10 Key Facts Story & Connection to SDG 3.3</div>
        <div className="section-title">What The Stand Teaches Us About Disease</div>
        <p style={{color:"var(--soft)",fontSize:"0.92rem",lineHeight:"1.7",maxWidth:"620px",marginBottom:"2rem"}}>Five facts explore the story itself, and five show how it connects directly to the global goal of ending infectious disease.</p>
        <div style={{display:"flex",gap:"0.75rem",marginBottom:"1.5rem",flexWrap:"wrap"}}>
          <span style={{background:"rgba(45,27,94,0.1)",color:"#2d1b5e",fontSize:"0.78rem",fontWeight:700,padding:"0.3rem 0.85rem",borderRadius:"999px"}}>📖 About the Story</span>
          <span style={{background:"rgba(224,90,58,0.1)",color:"var(--coral)",fontSize:"0.78rem",fontWeight:700,padding:"0.3rem 0.85rem",borderRadius:"999px"}}>🔗 SDG 3.3 Connection</span>
        </div>
        <div className="facts-grid">
          {novelFacts.map((f, i) => (
            <div className={`fact-card ${f.type}`} key={i}>
              <div className="fact-num">{f.num}</div>
              <span className={`fact-type ${f.type}`}>{f.type === "story" ? "📖 Story" : "🔗 Connection"}</span>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
        <div className="novel-theme-box">
          <h3>Why This Book Matters for This Project</h3>
          <p>The Stand is a horror novel but it works as a warning too. King wrote it in the 1970s and it still feels like something that could actually happen. The scariest part is not the monsters. It is watching normal society fall apart because there was no system to stop the disease in time.</p>
          <p>That is exactly why SDG 3.3 exists. The goal is to build those systems before we need them. The book shows what things look like when we do not.</p>
        </div>
      </div>
    </div>
  );
}

function BioPage() {
  return (
    <div className="page">
      <div className="bio-hero">
        <div className="home-hero-badge" style={{background:"rgba(255,255,255,0.2)",color:"white"}}>Bio Connection</div>
        <h1>Dr. Anthony Fauci</h1>
        <p>An immunologist who spent almost 40 years fighting the world's deadliest diseases. His career basically looks like a roadmap for everything SDG 3.3 is trying to do.</p>
      </div>
      <div className="bio-body">
        <div className="bio-profile">
          <div style={{display:"flex",flexDirection:"column",gap:"1.25rem"}}>
            <div className="bio-photo-wrap">
              <div className="bio-photo-placeholder">
                <div className="icon">🧬</div>
                <p>Dr. Anthony Fauci<br />(1940 – present)</p>
              </div>
              <div className="bio-photo-label">
                <h3>Dr. Anthony Fauci</h3>
                <p>Director, NIAID 1984–2022</p>
              </div>
            </div>
            <div className="power-quote">
              <span className="qmark">"</span>
              <blockquote>The development of safe and effective vaccines in record time represents an extraordinary scientific achievement.</blockquote>
              <cite>: Dr. Anthony Fauci, on COVID-19 vaccine development</cite>
            </div>
          </div>
          <div className="bio-facts">
            <p style={{color:"var(--soft)",fontSize:"0.9rem",lineHeight:"1.7",marginBottom:"0.5rem"}}>Five key facts about Fauci's life and his direct connection to SDG Target 3.3:</p>
            {bioFacts.map((f, i) => (
              <div className="bio-fact" key={i}>
                <div className="bio-fact-icon">{f.icon}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-tag">Career Timeline</div>
        <div className="bio-timeline">
          <h3>A Life Spent Fighting Disease</h3>
          {bioTimeline.map((item, i) => (
            <div className="btl-item" key={i}>
              <div className="btl-year">{item.year}</div>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="bio-connection-box">
          <h3>Why Fauci Connects to SDG 3.3</h3>
          <p>Every disease that SDG 3.3 targets is something Fauci worked on at some point. HIV, Ebola, COVID-19, global cooperation on vaccines. He did not just study these things. He was in the room making decisions that affected millions of people.</p>
          <p>The UN says Goal 3 needs strong international teamwork to work. Fauci spent his whole career doing exactly that. You could argue his life is basically a real-world example of what SDG 3.3 is asking for.</p>
        </div>
      </div>
    </div>
  );
}

function ActionPage() {
  return (
    <div className="page">
      <div className="action-hero">
        <div className="home-hero-badge" style={{background:"var(--gold)"}}>Your Action Page</div>
        <h1>You Can Make a Difference</h1>
        <p>You do not have to be a doctor or a scientist to help with this. There are real things a middle schooler can do. Here are six of them.</p>
      </div>
      <div className="action-body">
        <div className="action-intro">
          <div className="impact-chip">
            <span className="big">1</span>
            <p>person taking action inspires others around them</p>
          </div>
          <div className="impact-chip" style={{background:"var(--coral)"}}>
            <span className="big">6</span>
            <p>specific actions any 7th grader can take today</p>
          </div>
          <div className="impact-chip" style={{background:"var(--dark)"}}>
            <span className="big">$0</span>
            <p>required. Most of these things cost nothing.</p>
          </div>
        </div>

        <div className="section-tag">What You Can Do</div>
        <div className="section-title">6 Actions for a Healthier World</div>
        <div className="action-cards">
          {actionCards.map((card, i) => (
            <div className="action-card" key={i}>
              <div className="action-card-num">{card.num}</div>
              <div className="action-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <span className="impact-tag">⚡ {card.impact}</span>
            </div>
          ))}
        </div>

        <div className="pledge-section">
          <h2>Take the Pledge</h2>
          <p>Governments and scientists are not going to fix this alone. Regular people have to care about it too. The Stand is a story about what happens when nobody acts in time. Fauci is an example of what it looks like when someone actually does something. Both of them show that this stuff matters.</p>
          <div className="pledge-actions">
            <span className="pledge-pill">🧼 Wash my hands properly</span>
            <span className="pledge-pill">📢 Share accurate health info</span>
            <span className="pledge-pill">💉 Stay up to date on vaccines</span>
            <span className="pledge-pill">🤝 Volunteer in my community</span>
            <span className="pledge-pill">📚 Keep learning about global health</span>
          </div>
          <p className="pledge-quote">"We are only as healthy as the most vulnerable person in our community."</p>
        </div>
      </div>
    </div>
  );
}

const acronyms = [
  {
    group: "The UN Goal",
    items: [
      { abbr: "UN", full: "United Nations", desc: "An international organization made up of almost every country in the world. It was created after World War II to promote peace and cooperation. The UN sets goals like SDG 3.3 that countries agree to work toward together." },
      { abbr: "SDG", full: "Sustainable Development Goal", desc: "A set of 17 goals the UN created in 2015 for countries to reach by 2030. They cover things like ending poverty, clean water, and good health. SDG 3 is specifically about health and well-being for everyone." },
      { abbr: "WHO", full: "World Health Organization", desc: "The part of the UN that deals specifically with global health. The WHO tracks disease outbreaks, sets health standards, and coordinates responses to things like COVID-19 and Ebola. Based in Geneva, Switzerland." },
      { abbr: "CDC", full: "Centers for Disease Control and Prevention", desc: "The main public health agency of the United States government. The CDC monitors disease trends, recommends vaccines, and sends teams to help during outbreaks. Fauci worked closely with the CDC throughout his career." },
    ]
  },
  {
    group: "Diseases and Medicine",
    items: [
      { abbr: "HIV", full: "Human Immunodeficiency Virus", desc: "A virus that attacks the immune system. If untreated, it leads to AIDS. HIV is spread through blood, sexual contact, or from mother to child. Fauci spent a large part of his career fighting this disease." },
      { abbr: "AIDS", full: "Acquired Immunodeficiency Syndrome", desc: "The late stage of HIV infection, where the immune system is so damaged it cannot fight off basic infections. Thanks to treatment developed partly by Fauci's team, most people with HIV never reach this stage today." },
      { abbr: "TB", full: "Tuberculosis", desc: "A bacterial infection that mainly attacks the lungs. It spreads through the air when infected people cough or sneeze. TB kills about 1.3 million people a year even though it has been treatable since the 1940s." },
      { abbr: "ART", full: "Antiretroviral Therapy", desc: "The treatment used to manage HIV. It does not cure HIV but keeps the virus at a very low level so the person can live a normal, healthy life. Fauci's research was key in developing and improving ART." },
      { abbr: "NTD", full: "Neglected Tropical Disease", desc: "A group of diseases that mostly affect the world's poorest populations, including things like elephantiasis and river blindness. They are called neglected because wealthy countries do not get them, so less money goes into research." },
      { abbr: "COVID-19", full: "Coronavirus Disease 2019", desc: "A respiratory disease caused by the SARS-CoV-2 coronavirus. It spread globally in 2020 and caused millions of deaths. Fauci was the main public health voice in the U.S. during the pandemic." },
    ]
  },
  {
    group: "Institutions in the Project",
    items: [
      { abbr: "NIAID", full: "National Institute of Allergy and Infectious Diseases", desc: "The U.S. government research institute that Fauci directed from 1984 to 2022. NIAID funds and conducts research on infectious diseases, including HIV, Ebola, flu, and COVID-19. It is part of the NIH." },
      { abbr: "NIH", full: "National Institutes of Health", desc: "The main medical research agency of the U.S. government. NIAID is one of 27 institutes under the NIH. The NIH funds a huge amount of the medical research that leads to new treatments and vaccines." },
      { abbr: "UNICEF", full: "United Nations International Children's Emergency Fund", desc: "A UN agency focused on helping children worldwide. UNICEF provides vaccines, food, clean water, and education in developing countries. They are one of the organizations you can donate to on the Action page." },
    ]
  },
];

const speakerNotes = [
  {
    step: "1", section: "Introduction", time: "~45 sec",
    script: `Hi, my name is Ethan Vargas and my passion project is about SDG 3.3, which stands for Sustainable Development Goal 3, Target 3.3. That is the United Nations goal to end major infectious disease epidemics by the year 2030.

The diseases it covers include HIV, which stands for Human Immunodeficiency Virus, AIDS, which is Acquired Immunodeficiency Syndrome, TB which is tuberculosis, malaria, hepatitis, and others.

I chose this topic because I think it is one of the most unfair problems in the world. People are dying from diseases we already know how to treat. That is not a medical failure. It is a fairness problem.`,
    tips: ["Make eye contact with the audience from the start", "Spell out every acronym the first time you say it", "Pause after the last sentence to let it land"]
  },
  {
    step: "2", section: "The Issue (Home Page)", time: "~60 sec",
    script: `So what exactly is the problem?

Around 1.3 million people die from tuberculosis every year. TB has been treatable since the 1940s. 249 million people get malaria annually. There is a vaccine now, but billions of people in poorer countries still cannot access it.

The reason these diseases keep killing people is not that we lack cures. It is that the cures do not reach everyone. Poverty, broken healthcare systems, and misinformation all get in the way.

SDG 3.3 is the UN's plan to fix that by 2030. It calls on every country and international organization to work together to end these epidemics.`,
    tips: ["Point to the stat chips on screen as you name the numbers", "Slow down on '1.3 million' and '249 million' so the numbers register", "You can briefly show the FAQ section if you want to walk through the basics"]
  },
  {
    step: "3", section: "Novel Connection (The Stand)", time: "~75 sec",
    script: `My novel connection is The Stand by Stephen King, published in 1978.

The story is set after a superflu called Captain Trips kills almost everyone on earth. The survivors have to figure out how to rebuild society from nothing. They split into two groups: the Boulder Free Zone, which is based on people cooperating, and Randall Flagg's group in Las Vegas, which runs on fear and control.

The theme of the book is that people always have to choose between doing the right thing and just looking out for themselves. That applies directly to global health. Countries can cooperate and share resources, or they can only care about their own populations. The book shows what both choices lead to.

The character Frannie Goldsmith also stood out to me. She starts scared and ends up as a leader. It shows that anyone can step up when things get serious.`,
    tips: ["Reference the fact cards on screen as you go through points", "Keep the plot summary brief. Focus most of your time on the connection to disease", "The two groups = a good visual hook. Point to them if showing the website"]
  },
  {
    step: "4", section: "Bio Connection (Dr. Fauci)", time: "~75 sec",
    script: `My biographical connection is Dr. Anthony Fauci.

Fauci was born in 1940 in Brooklyn, New York. In 1984 he became the director of NIAID, which stands for the National Institute of Allergy and Infectious Diseases. He stayed in that role for 38 years.

His biggest contribution was probably his work on HIV and AIDS. Before his research, most people with HIV would die. He helped develop ART, which stands for antiretroviral therapy. That turned HIV into something people can live with. Millions of people are alive today because of that.

He also led the response to the Ebola outbreak in 2014 and was the main public health voice during COVID-19. He consistently pushed for countries to work together on disease because he understood that viruses do not care about borders.

His quote on the vaccine was: "The development of safe and effective vaccines in record time represents an extraordinary scientific achievement."`,
    tips: ["Spell out NIAID, ART when you say them", "Point to the timeline on screen", "Practice the quote out loud a few times so it sounds natural, not read"]
  },
  {
    step: "5", section: "Action Page", time: "~60 sec",
    script: `So what can we actually do about this?

The action page has six things a 7th grader can realistically do. The first two are the most personal. Washing your hands for 20 full seconds sounds simple but it actually cuts disease spread significantly. And volunteering at a nursing home gets you directly in contact with the people most at risk.

For bigger impact, you can fundraise. Ten dollars to the Against Malaria Foundation can buy mosquito nets that protect two families. You can also just talk about this. Most people have no idea what SDG 3.3 is, and the more people who know, the more likely it is to actually get funded and prioritized.

The main point is you do not have to be a scientist or a politician. You just have to do something.`,
    tips: ["You can gesture to each action card on screen as you mention it", "The $10 stat is memorable, use it", "End this section with energy. It is the call to action part"]
  },
  {
    step: "6", section: "Closing", time: "~30 sec",
    script: `To close: The Stand showed us what a world without disease control looks like. Dr. Fauci showed us what fighting back looks like. And SDG 3.3 is the actual roadmap.

The deadline is 2030. That is four years away. Progress is happening but it is not fast enough. Every person who learns about this and decides to do something, even something small, is part of the solution.

Thank you.`,
    tips: ["Speak slowly on the closing", "Make eye contact on 'every person who learns about this'", "Do not rush to finish. Let the last line breathe before you say thank you"]
  },
];

const qaItems = [
  {
    q: "Why did you choose this specific topic?",
    a: "I picked it because it made me frustrated when I learned that diseases like TB are killing over a million people a year even though we have had treatments since the 1940s. That felt wrong to me. It is not a lack of science, it is a lack of fairness in who gets access to medicine. I wanted to understand why that happens and what could actually be done about it."
  },
  {
    q: "What was the most surprising thing you learned?",
    a: "Probably that tuberculosis kills more people than malaria every year, and most people have never even heard of it as a current problem. I think people assume TB is a historical disease. It is not. It is killing 1.3 million people right now. That really surprised me."
  },
  {
    q: "How does The Stand connect to your cause?",
    a: "The Stand is about what happens when a disease spreads with nothing to stop it. The whole society collapses. SDG 3.3 is basically the real-world plan to make sure that never happens. The book helped me see why public health infrastructure actually matters. When it is gone, even small problems start killing people."
  },
  {
    q: "Why did you pick Dr. Fauci as your biographical connection?",
    a: "Because his career basically covers every disease that SDG 3.3 targets. HIV, Ebola, COVID-19. He worked on all of them. And he was not just a researcher. He was in the room making decisions that affected millions of people. He is probably the best real-world example of what SDG 3.3 is asking countries and scientists to do."
  },
  {
    q: "What can a middle schooler actually do to help?",
    a: "More than most people think. Washing your hands properly is a genuinely effective disease prevention method. Fundraising for groups like the Against Malaria Foundation means donations go directly to mosquito nets and vaccines. And just talking about this topic helps. Most people do not know what SDG 3.3 is. The more people who do, the more political pressure there is to fund it."
  },
  {
    q: "Do you think the 2030 deadline is realistic?",
    a: "Honestly, probably not for all of it. Progress on HIV and malaria has been real, but TB is still way behind target. And the COVID-19 pandemic set a lot of global health progress back. But I think the deadline still matters because it creates accountability. Countries have to report on where they are. Without the deadline it would be easier to just let it slide."
  },
  {
    q: "What is the difference between SDG 3 and SDG 3.3?",
    a: "SDG 3 is the big goal, which is ensuring healthy lives and promoting well-being for all ages. It covers a lot of things including mental health, road safety, and access to medicines. SDG 3.3 is one specific target within that goal, focused specifically on ending infectious disease epidemics. That is the part I focused on."
  },
  {
    q: "What would happen if SDG 3.3 is not achieved by 2030?",
    a: "The diseases do not stop just because the deadline passed. Millions more people would keep dying from preventable and treatable diseases. Drug-resistant strains of diseases like TB would keep getting worse. And the economic cost is huge too. Sick populations cannot work or go to school, which keeps communities in poverty. It becomes a cycle that is hard to break."
  },
];

function AcronymsPage() {
  return (
    <div className="page">
      <div className="acro-hero">
        <div className="home-hero-badge">Reference Guide</div>
        <h1>Acronyms Explained</h1>
        <p>Every abbreviation used in this project, fully spelled out and explained in plain language.</p>
      </div>
      <div className="acro-body">
        {acronyms.map((group, gi) => (
          <div key={gi}>
            <div className="acro-section-label">{group.group}</div>
            {group.items.map((item, i) => (
              <div className="acro-card" key={i}>
                <div className="acro-abbr">{item.abbr}</div>
                <div>
                  <div className="acro-full">{item.full}</div>
                  <div className="acro-desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function NotesPage() {
  const [open, setOpen] = useState(null);
  return (
    <div className="page">
      <div className="notes-hero">
        <div className="home-hero-badge" style={{background:"rgba(255,255,255,0.2)",color:"white"}}>Presentation Prep</div>
        <h1>Speaker Notes</h1>
        <p>Your full script, section by section. Click any card to expand it. Practice out loud at least twice before presenting.</p>
      </div>
      <div className="notes-body">
        {speakerNotes.map((note, i) => (
          <div className="note-card" key={i}>
            <div className="note-header" onClick={() => setOpen(open === i ? null : i)}>
              <div className="note-step">{note.step}</div>
              <div className="note-section-title">{note.section}</div>
              <div className="note-time">{note.time}</div>
              <div className={`note-chevron ${open === i ? "open" : ""}`}>▼</div>
            </div>
            {open === i && (
              <div className="note-body">
                <div className="note-script">{note.script}</div>
                <div className="note-tips">
                  <h5>Delivery Tips</h5>
                  <div className="tip-row">
                    {note.tips.map((t, j) => <span className="tip-pill" key={j}>✓ {t}</span>)}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <div className="timing-bar">
          <div>
            <h4>Estimated Total Time</h4>
            <p>Based on ~120 words per minute speaking pace</p>
          </div>
          <div className="timing-total">5:30 - 6:00</div>
        </div>
      </div>
    </div>
  );
}

function FlowchartPage() {
  const [openQA, setOpenQA] = useState(null);
  return (
    <div className="page">
      <div className="fc-hero">
        <div className="home-hero-badge" style={{background:"var(--gold)"}}>Presentation Map</div>
        <h1>Flowchart and Q&A Prep</h1>
        <p>A visual map of the presentation flow, plus answers to the questions you will likely get afterward.</p>
      </div>
      <div className="fc-body">
        <div className="section-tag">Presentation Flow</div>
        <div className="section-title" style={{marginBottom:"1.5rem"}}>How the Presentation Is Structured</div>
        <div className="flowchart">

          <div className="fc-node start"><h4>Start: Introduce Yourself and the Topic</h4></div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node action">
            <h4>Define SDG 3.3</h4>
            <p>Explain what SDG, UN, and WHO stand for. State the 2030 deadline. Show the stat chips: 1.3M TB deaths, 249M malaria cases.</p>
          </div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node action">
            <h4>Explain Why This Matters</h4>
            <p>Personal statement. These diseases are curable. The problem is access, not science. Show the FAQ cards briefly.</p>
          </div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node action">
            <h4>Novel Connection: The Stand</h4>
            <p>Plot summary (brief). Frannie's arc. The two groups. Theme: good vs. evil. Connect to SDG 3.3: disease kills without warning, cooperation is the answer.</p>
          </div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node action">
            <h4>Bio Connection: Dr. Anthony Fauci</h4>
            <p>Background, NIAID director 1984-2022. HIV/ART research. Ebola. COVID-19. Quote. Career timeline. Connection to every SDG 3.3 disease.</p>
          </div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node action">
            <h4>Your Action Page</h4>
            <p>6 things a 7th grader can do. Handwashing, volunteering, fundraising ($10 = mosquito nets), spreading info, staying vaccinated.</p>
          </div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node result">
            <h4>Closing Statement</h4>
            <p>Tie together The Stand, Fauci, and SDG 3.3. The deadline is 2030. Everyone can do something. Thank the audience.</p>
          </div>
          <div className="fc-arrow"><div className="fc-arrow-line"/><div className="fc-arrow-head"/></div>

          <div className="fc-node end"><h4>Q&A</h4></div>
        </div>

        <div className="qa-section">
          <h2>Likely Post-Presentation Questions</h2>
          <p>These are the questions you are most likely to get after your presentation. Click each one to see a prepared answer. Read them, but do not memorize them word for word. Just know the ideas so you can answer in your own words.</p>
          {qaItems.map((item, i) => (
            <div className="qa-card" key={i}>
              <div className="qa-q" style={{cursor:"pointer"}} onClick={() => setOpenQA(openQA === i ? null : i)}>
                {openQA === i ? "▼" : "▶"} {item.q}
              </div>
              {openQA === i && <div className="qa-a">{item.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


export default function SDG33Website() {
  const [active, setActive] = useState("home");
  const pages = { home: <HomePage />, novel: <NovelPage />, bio: <BioPage />, action: <ActionPage />, acronyms: <AcronymsPage />, notes: <NotesPage />, flowchart: <FlowchartPage /> };
  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <nav className="nav">
          <div className="nav-inner">
            <div className="nav-brand">SDG 3.3 | Ethan Vargas</div>
            {TABS.map(tab => (
              <button key={tab.id} className={`nav-tab ${active === tab.id ? "active" : ""}`} onClick={() => setActive(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
        {pages[active]}
        <div className="footer">
          <h3>Together For Better Health</h3>
          <p>SDG 3.3 | Ethan Vargas | Passion Project | Sources: ourworldindata.org, pmc.ncbi.nlm.nih.gov, cdc.gov</p>
        </div>
      </div>
    </>
  );
}