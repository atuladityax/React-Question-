import React, { useEffect, useMemo, useRef, useState } from "react";
import { topics } from "./data/topics.js";
import { mainConcepts } from "./data/mainConcepts.js";

function parseRoute() {
  let hash;
  try {
    hash = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return { type: "home" };
  }

  if (hash === "fundamentals" || hash === "interview-questions" || hash === "main-concepts") {
    return { type: hash };
  }

  const match = hash.match(/^(f|q)-([a-z0-9-]+)$/);
  if (match && topics.some((topic) => topic.id === match[2])) {
    return { type: match[1] === "f" ? "fundamental" : "questions", id: match[2] };
  }

  const mainMatch = hash.match(/^m-([a-z0-9-]+)$/);
  if (mainMatch && mainConcepts.some((topic) => topic.id === mainMatch[1])) {
    return { type: "main-concept", id: mainMatch[1] };
  }

  return { type: "home" };
}

function InlineText({ children }) {
  return String(children)
    .split(/~([^~]+)~/g)
    .map((part, index) =>
      index % 2 === 1 ? <code key={index}>{part}</code> : part,
    );
}

function Sidebar({ activeKey, onNavigate, onClose }) {
  const [expanded, setExpanded] = useState({
    fundamental: false,
    questions: false,
    "main-concepts": false,
  });
  const groups = [
    { kind: "fundamental", label: "Fundamentals", prefix: "f", overview: "fundamentals" },
    {
      kind: "questions",
      label: "Interview Questions",
      prefix: "q",
      overview: "interview-questions",
    },
    {
      kind: "main-concepts",
      label: "Main Concepts",
      prefix: "m",
      overview: "main-concepts",
    },
  ];

  return (
    <nav className="side" id="topic-navigation" aria-label="Topics">
      <div className="side-head">
        <span>Topics</span>
        <button
          className="side-close"
          type="button"
          aria-label="Close topic list"
          onClick={onClose}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m18 6-12 12M6 6l12 12" />
          </svg>
        </button>
      </div>
      {groups.map((group) => (
        <section className="side-group" key={group.kind}>
          <button
            className="side-group-toggle"
            type="button"
            aria-expanded={expanded[group.kind]}
            onClick={() =>
              setExpanded((current) => ({
                ...current,
                [group.kind]: !current[group.kind],
              }))
            }
          >
            {group.label}
            <svg
              className="side-chevron"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          {expanded[group.kind] && (
            <ul>
              <li>
                <a
                  href={`#${group.overview}`}
                  aria-current={activeKey === group.overview ? "page" : undefined}
                  onClick={onNavigate}
                >
                  {group.kind === "questions"
                    ? "Interview Questions"
                    : group.kind === "main-concepts"
                      ? "Main Concepts"
                      : "Overview"}
                </a>
              </li>
              {(group.kind === "main-concepts" ? mainConcepts : topics).map((topic) => (
                <li key={topic.id}>
                  <a
                    href={`#${group.prefix}-${topic.id}`}
                    aria-current={
                      activeKey === `${group.prefix}-${topic.id}` ? "page" : undefined
                    }
                    onClick={onNavigate}
                  >
                    {topic.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </nav>
  );
}

function CodeBlock({ code }) {
  const [label, setLabel] = useState("Copy");
  const timeout = useRef(null);
  const codeRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copyCode() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(code);
      setLabel("Copied");
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(codeRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
      setLabel("Press Ctrl+C");
    }

    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setLabel("Copy"), 1800);
  }

  return (
    <div className="code">
      <div className="code-top">
        <span>JSX</span>
        <button className="copy" type="button" onClick={copyCode}>
          {label}
        </button>
      </div>
      <pre>
        <code ref={codeRef}>{code}</code>
      </pre>
    </div>
  );
}

function Pager({ kind, index }) {
  const previous = index > 0 ? topics[index - 1] : null;
  const next = index < topics.length - 1 ? topics[index + 1] : null;

  return (
    <div className="pager">
      {previous && (
        <a className="prev" href={`#${kind}-${previous.id}`}>
          <small>Previous</small>
          {previous.title}
        </a>
      )}
      {next && (
        <a className="next" href={`#${kind}-${next.id}`}>
          <small>Next</small>
          {next.title}
        </a>
      )}
    </div>
  );
}

function TopicGrid({ kind }) {
  const isFundamentals = kind === "fundamental";

  return (
    <ul className="tgrid">
      {topics.map((topic) => {
        const summary = topic.summary.split(". ")[0].replace(/\.$/, "") + ".";
        return (
          <li key={topic.id}>
            <a href={`#${isFundamentals ? "f" : "q"}-${topic.id}`}>
              {topic.title}
              <small>
                {isFundamentals ? (
                  <InlineText>{summary}</InlineText>
                ) : (
                  `${topic.qs.length} questions`
                )}
              </small>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function HomePage() {
  return (
    <div className="home-page">
      <h1 className="sr-only">React Fundamentals Mastery</h1>
      <a className="btn start-btn" href="#fundamentals">
        Start reading
        <span aria-hidden="true">&rarr;</span>
      </a>
      <div className="home-cards">
        {[
          { kind: "fundamental", label: "Fundamentals", prefix: "f" },
          { kind: "questions", label: "Interview Questions", prefix: "q" },
        ].map((group) => (
          <section className="home-card" key={group.kind}>
            <h2>{group.label}</h2>
            <ul className="home-topic-list">
              <li>
                <a href={`#${group.kind === "fundamental" ? "fundamentals" : "interview-questions"}`}>
                  {group.kind === "fundamental" ? "Overview" : "Interview Questions"}
                </a>
              </li>
              {topics.map((topic) => (
                <li key={topic.id}>
                  <a href={`#${group.prefix}-${topic.id}`}>{topic.title}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function CategoryPage({ kind }) {
  const isFundamentals = kind === "fundamental";

  return (
    <>
      <p className="crumb">{isFundamentals ? "fundamentals" : "interview-questions"}</p>
      <h1>{isFundamentals ? "Fundamentals" : "Interview Questions"}</h1>
      <p className="lead">
        {isFundamentals
          ? "Learn each idea in plain words, with one example and one common mistake."
          : "Questions that interviewers often ask on each topic, with short answers you can say out loud."}
      </p>
      <h2 className="sub">{topics.length} topics</h2>
      <TopicGrid kind={kind} />
    </>
  );
}

function MainConceptsPage() {
  return (
    <>
      <p className="crumb">main-concepts</p>
      <h1>Main Concepts</h1>
      <p className="lead">
        155 interview questions across 14 core React topics, written in easy,
        interview-ready English.
      </p>
      <h2 className="sub">{mainConcepts.length} topics</h2>
      <ul className="tgrid">
        {mainConcepts.map((topic) => (
          <li key={topic.id}>
            <a href={`#m-${topic.id}`}>
              {topic.title}
              <small>{topic.qs.length} questions</small>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function MainConceptPage({ topic }) {
  return (
    <>
      <p className="crumb">
        <a href="#main-concepts">main-concepts</a> / {topic.id}
      </p>
      <h1>{topic.title}</h1>
      <p className="lead">
        {topic.qs.length} questions you may be asked. Tap a question to see the
        answer.
      </p>
      <h2 className="sub">Questions</h2>
      {topic.qs.map(([question, answer], questionIndex) => (
        <details className="qa" key={question} open={questionIndex === 0}>
          <summary>
            <span className="qa-question">
              <InlineText>{question}</InlineText>
            </span>
          </summary>
          <div className="ans">
            <p>
              <InlineText>{answer}</InlineText>
            </p>
          </div>
        </details>
      ))}
    </>
  );
}

function FundamentalPage({ topic, index }) {
  return (
    <>
      <p className="crumb">
        <a href="#fundamentals">fundamentals</a> / {topic.id}
      </p>
      <h1>{topic.title}</h1>
      <p className="lead">
        <InlineText>{topic.summary}</InlineText>
      </p>
      <h2 className="sub">Key points</h2>
      <ul className="pts">
        {topic.points.map((point) => (
          <li key={point}>
            <InlineText>{point}</InlineText>
          </li>
        ))}
      </ul>
      <h2 className="sub">Example</h2>
      <CodeBlock code={topic.code} />
      <h2 className="sub">Common mistake</h2>
      <div className="warn">
        <InlineText>{topic.mistake}</InlineText>
      </div>
      <a className="jump" href={`#q-${topic.id}`}>
        Practise {topic.qs.length} interview questions on this topic &rarr;
      </a>
      <Pager kind="f" index={index} />
    </>
  );
}

function QuestionsPage({ topic, index }) {
  return (
    <>
      <p className="crumb">
        <a href="#interview-questions">interview-questions</a> / {topic.id}
      </p>
      <h1>{topic.title}</h1>
      <p className="lead">
        {topic.qs.length} questions you may be asked. Tap a question to see the
        answer.
      </p>
      <h2 className="sub">Questions</h2>
      {topic.qs.map(([question, answer], questionIndex) => (
        <details className="qa" key={question} open={questionIndex === 0}>
          <summary>
            <span className="qa-question">
              <InlineText>{question}</InlineText>
            </span>
          </summary>
          <div className="ans">
            <p>
              <InlineText>{answer}</InlineText>
            </p>
          </div>
        </details>
      ))}
      <a className="jump" href={`#f-${topic.id}`}>
        &larr; Read the notes on {topic.title}
      </a>
      <Pager kind="q" index={index} />
    </>
  );
}

function Page({ route }) {
  if (route.type === "fundamentals") return <CategoryPage kind="fundamental" />;
  if (route.type === "interview-questions") return <CategoryPage kind="questions" />;
  if (route.type === "main-concepts") return <MainConceptsPage />;
  if (route.type === "main-concept") {
    const topic = mainConcepts.find((item) => item.id === route.id);
    return topic ? <MainConceptPage topic={topic} /> : <HomePage />;
  }
  if (route.type === "fundamental" || route.type === "questions") {
    const index = topics.findIndex((topic) => topic.id === route.id);
    const topic = topics[index];
    return route.type === "fundamental" ? (
      <FundamentalPage topic={topic} index={index} />
    ) : (
      <QuestionsPage topic={topic} index={index} />
    );
  }
  return <HomePage />;
}

function searchTopics(query) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const entries = [
    ...topics.flatMap((topic) => [
    {
      href: `f-${topic.id}`,
      title: topic.title,
      tag: "Fundamentals",
      haystack: `${topic.title} ${topic.summary} ${topic.points.join(" ")}`.toLowerCase(),
      snippet: topic.summary.replace(/~/g, ""),
    },
    {
      href: `q-${topic.id}`,
      title: topic.title,
      tag: "Interview",
      haystack: `${topic.title} ${topic.qs.flat().join(" ")}`.toLowerCase(),
      snippet: topic.qs[0][0].replace(/~/g, ""),
    },
    ]),
    ...mainConcepts.map((topic) => ({
      href: `m-${topic.id}`,
      title: topic.title,
      tag: "Main Concepts",
      haystack: `${topic.title} ${topic.qs.flat().join(" ")}`.toLowerCase(),
      snippet: topic.qs[0][0].replace(/~/g, ""),
    })),
  ];

  return entries
    .map((entry) => {
      if (!words.length) return { ...entry, score: 1 };
      if (!words.every((word) => entry.haystack.includes(word))) {
        return { ...entry, score: -1 };
      }
      const score = words.reduce(
        (total, word) =>
          total + (entry.title.toLowerCase().includes(word) ? 10 : 2),
        0,
      );
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}

function SearchDialog({ onClose }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const results = useMemo(() => searchTopics(query), [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleKeyDown(event) {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setSelected((current) => (current + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setSelected((current) => (current - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && results[selected]) {
      window.location.hash = results[selected].href;
      onClose();
    }
  }

  return (
    <div
      className="sr"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="sr-box" role="dialog" aria-modal="true" aria-label="Search topics">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search topics, e.g. useEffect, keys, props"
          autoComplete="off"
          spellCheck="false"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
        />
        <ul className="sr-list" role="listbox">
          {results.length ? (
            results.map((result, index) => (
              <li key={result.href}>
                <a
                  href={`#${result.href}`}
                  role="option"
                  aria-selected={index === selected}
                  onClick={onClose}
                >
                  {result.title}
                  <span className="tag">{result.tag}</span>
                  <small>
                    {result.snippet.length > 90
                      ? `${result.snippet.slice(0, 88)}...`
                      : result.snippet}
                  </small>
                </a>
              </li>
            ))
          ) : (
            <li className="sr-empty">
              {query.trim() ? `No topics match "${query.trim()}".` : "No topics found."}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(parseRoute);
  const [navOpen, setNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 860px)").matches,
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const sidebarExpanded = isMobile ? navOpen : !sidebarCollapsed;
  const sidebarLabel = isMobile
    ? navOpen
      ? "Close topic list"
      : "Open topic list"
    : sidebarCollapsed
      ? "Show sidebar"
      : "Hide sidebar";
  const activeKey =
    route.type === "fundamental"
      ? `f-${route.id}`
      : route.type === "questions"
        ? `q-${route.id}`
        : route.type === "main-concept"
          ? `m-${route.id}`
          : route.type;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 860px)");
    function updateViewport(event) {
      setIsMobile(event.matches);
      setNavOpen(false);
    }

    breakpoint.addEventListener("change", updateViewport);
    return () => breakpoint.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    function updateRoute() {
      setRoute(parseRoute());
      setNavOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
        setNavOpen(false);
      }
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  function toggleSidebar() {
    if (isMobile) {
      setNavOpen((open) => !open);
    } else {
      setSidebarCollapsed((collapsed) => !collapsed);
    }
  }

  return (
    <div className={`app${navOpen ? " nav-open" : ""}`}>
      <header className="bar">
        <div className="bar-in">
          <button
            className="menu-btn"
            type="button"
            aria-label={sidebarLabel}
            title={sidebarLabel}
            aria-expanded={sidebarExpanded}
            aria-controls="topic-navigation"
            onClick={toggleSidebar}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M9 4v16" />
            </svg>
          </button>
          <a className="brand" href="#home">
            <span className="mark">JS</span>
            <span className="name">JS Mastery</span>
          </a>
          <button
            className="search-btn"
            type="button"
            aria-label="Search topics"
            onClick={() => setSearchOpen(true)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>Search topics...</span>
            <kbd>⌘ K</kbd>
          </button>
          <button
            className="theme-btn"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
              </svg>
            )}
          </button>
        </div>
      </header>
      <div
        className={`shell${sidebarCollapsed && !isMobile ? " sidebar-collapsed" : ""}`}
      >
        <Sidebar
          activeKey={activeKey}
          onNavigate={() => setNavOpen(false)}
          onClose={() => setNavOpen(false)}
        />
        <main>
          <Page route={route} />
        </main>
      </div>
      <button
        className="scrim"
        type="button"
        aria-label="Close topic list"
        onClick={() => setNavOpen(false)}
      />
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
