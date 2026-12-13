import { useEffect, useRef, useState } from "react";
import { profile, classes, quests, defaultQuest, history } from "./data/projects.js";

// Read ?quest=<id> so you can send someone a link straight to one project.
function initialQuest() {
  const id = new URLSearchParams(window.location.search).get("quest");
  return quests.some((q) => q.id === id) ? id : defaultQuest;
}

export default function App() {
  const [selected, setSelected] = useState(initialQuest);
  const logRef = useRef(null);
  const quest = quests.find((q) => q.id === selected) ?? quests[0];

  function pick(id) {
    setSelected(id);
    const url = new URL(window.location.href);
    url.searchParams.set("quest", id);
    window.history.replaceState(null, "", url);
    // On narrow screens the quest log sits below the tree, so bring it into view.
    if (window.matchMedia("(max-width: 900px)").matches) {
      requestAnimationFrame(() => logRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }

  // If someone arrives with ?quest=, scroll to the tree.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("quest")) {
      document.getElementById("tree")?.scrollIntoView();
    }
  }, []);

  const branches = Object.entries(classes).map(([name, c]) => ({
    name,
    ...c,
    nodes: quests.filter((q) => q.cls === name),
  }));

  return (
    <div className="page">
      <div className="wrap">
        <header className="topbar">
          <a href="#top" className="brand">{profile.name}</a>
          <nav aria-label="Main">
            <a href="#tree">Skill tree</a>
            <a href="#history">Party history</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main>
          <section id="top" className="hero">
            <div className="hero-text">
              <span className="eyebrow">Character sheet · {profile.location}</span>
              <h1>{profile.name}</h1>
              <p className="lead">{profile.intro}</p>
              <div className="actions">
                <a className="btn btn-gold" href="#tree">Explore the skill tree</a>
                <a className="btn btn-ghost" href={"mailto:" + profile.email}>{profile.email}</a>
              </div>
            </div>
            <aside className="sheet" aria-label="Classes">
              <span className="eyebrow">Classes</span>
              {branches.map((b) => (
                <div className="class-row" key={b.name}>
                  <span className="class-bar" style={{ background: b.color }} />
                  <div className="class-name">
                    <b style={{ color: b.color }}>{b.name}</b>
                    <span>{b.label}</span>
                  </div>
                  <span className="class-count">
                    {b.nodes.length} {b.nodes.length === 1 ? "quest" : "quests"}
                  </span>
                </div>
              ))}
            </aside>
          </section>

          <section id="tree" className="section">
            <h2>Skill tree</h2>
            <p className="sub">Each node is a real project. Pick one to open its quest log.</p>
            <div className="tree-layout">
              <div className="tree">
                {branches.map((b) => (
                  <div className="branch" key={b.name} style={{ "--c": b.color }}>
                    <div className="branch-head">
                      <b>{b.name}</b>
                      <span>{b.label}</span>
                    </div>
                    {b.nodes.map((n) => {
                      const on = n.id === selected;
                      return (
                        <div className="node-wrap" key={n.id}>
                          <span className="link" aria-hidden="true" />
                          <button
                            type="button"
                            className={on ? "node on" : "node"}
                            aria-pressed={on}
                            aria-controls="quest-log"
                            onClick={() => pick(n.id)}
                          >
                            {n.short}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <article
                id="quest-log"
                ref={logRef}
                className="quest"
                aria-live="polite"
                style={{ "--c": classes[quest.cls].color }}
              >
                <span className="quest-tag">Quest log · {quest.cls} · {classes[quest.cls].label}</span>
                <h3>{quest.title}</h3>
                <span className="quest-meta">{quest.where} · {quest.when}</span>
                <p>{quest.summary}</p>
                <ul>
                  {quest.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="loot"><b>Loot:</b> {quest.stack}</div>
              </article>
            </div>
          </section>

          <section id="history" className="section">
            <h2>Party history</h2>
            <div className="history">
              {history.map((h) => (
                <div className="history-card" key={h.role + h.org}>
                  <b>{h.role}</b>
                  <span>{h.org} · {h.when}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="contact">
            <div>
              <h2>Recruit this party member</h2>
              <p>{profile.lookingFor}</p>
            </div>
            <div className="actions">
              <a className="btn btn-gold" href={"mailto:" + profile.email}>Email me</a>
              <a className="btn btn-outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn btn-outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </section>
        </main>

        <footer className="footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React and Vite.</span>
        </footer>
      </div>
    </div>
  );
}
