import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  X,
  Copy,
  Check,
  Plus,
  Monitor,
  Smartphone,
  Tablet,
  Mail,
  Database,
  Bell,
  MousePointer2,
  Terminal,
  Globe,
  ShoppingBag,
  Blocks,
  Cable,
  Workflow,
  Compass,
  PenTool,
  CodeXml,
  Rocket,
  ArrowRight,
  Wallet,
  RefreshCw,
  FilePenLine,
  ListChecks,
  MessageCircle,
} from "lucide-react";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siFigma,
  siVercel,
} from "simple-icons";
import "@fontsource-variable/inter/index.css";
import "./style.css";

const email = "orin@it.com";
const sections = ["Home", "Services", "Process", "Planner", "FAQ"];
const services = [
  {
    Demo: Design,
    title: "Web design",
    text: "From page layouts to clickable prototypes, we design around what your visitors need to find and do.",
  },
  {
    Demo: Responsive,
    title: "Web development",
    text: "We build fast, accessible sites that adapt to every screen, with editing tools for your team.",
  },
  {
    Demo: Automation,
    title: "Custom software",
    text: "We connect your tools, automate repetitive tasks and build dashboards for the way you work.",
  },
];
const steps = [
  [
    "Discovery",
    "We start with a conversation about your customers and the problem you want to solve. Together we agree on scope, timing and budget.",
  ],
  [
    "Design",
    "You review the structure and a working prototype. We refine the visuals and interactions with your feedback before development begins.",
  ],
  [
    "Development",
    "We build the interface, connect your data and share a preview so you can try key tasks on your own devices.",
  ],
  [
    "Launch & handover",
    "We test performance and accessibility, publish the site and walk your team through managing it. We can also plan ongoing improvements.",
  ],
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Orin home">
      <img src="/orin.svg" alt="" />
      Orin
    </a>
  );
}

function Header({ contact }: { contact: () => void }) {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const targets = sections.map((name) =>
      document.getElementById(name.toLowerCase())!,
    );
    let frame = 0;
    function update() {
      frame = 0;
      const line = Math.max(145, window.innerHeight * 0.32);
      let index = 0;
      for (let i = 1; i < targets.length; i++) {
        if (targets[i].getBoundingClientRect().top > line) break;
        index = i;
      }
      setActive(index);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    targets.forEach((target) => observer.observe(target));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <header
      className="wrap"
      ref={bar}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a, .talk")) setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={toggle}
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="main-nav" aria-label="Main" className={open ? "open" : ""}>
        <span
          className="nav-highlight"
          aria-hidden="true"
          style={{ "--offset": active * 100 + "%" } as React.CSSProperties}
        />
        {sections.map((name, i) => (
          <a
            key={name}
            href={"#" + name.toLowerCase()}
            aria-current={active === i ? "location" : undefined}
          >
            {name}
          </a>
        ))}
      </nav>
      <button className="btn talk" onClick={contact}>
        Let’s talk <ArrowUpRight />
      </button>
    </header>
  );
}

const technologies = [
  siFigma,
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siVercel,
];

function Intro() {
  const art = useRef<HTMLDivElement>(null);
  function moveGlass(x: number, y: number) {
    art.current?.style.setProperty("--mx", String(x));
    art.current?.style.setProperty("--my", String(y));
  }
  function followPointer(event: React.PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    moveGlass(
      (2 * (event.clientX - bounds.left)) / bounds.width - 1,
      (2 * (event.clientY - bounds.top)) / bounds.height - 1,
    );
  }
  return (
    <div
      id="home"
      onPointerMove={followPointer}
      onPointerLeave={() => moveGlass(0, 0)}
    >
      <div className="wrap intro">
        <div className="hero">
          <div className="copy">
            <div className="status">
              <i />
              Available for new projects
            </div>
            <h1>
              Web design &amp;
              <br />
              <span>development.</span>
            </h1>
            <p>
              Orin is a digital studio building custom websites and software
              that make your business run better.
            </p>
            <div className="actions">
              <a className="btn primary" href="#planner">
                Start a project <ArrowUpRight />
              </a>
              <a href="#services" className="btn">
                Our services <ArrowDown />
              </a>
            </div>
          </div>
          <div className="art" ref={art} aria-hidden="true">
            <img fetchPriority="high" src="/glass.webp" alt="" />
            <span className="tool pointer">
              <MousePointer2 />
            </span>
            <span className="tool terminal">
              <Terminal />
            </span>
          </div>
        </div>
        <div className="stack" role="group" aria-label="Technologies we use">
          {[0, 1].map((copy) => (
            <div className="logo-row" key={copy} aria-hidden={copy === 1}>
              {technologies.map((icon) => (
                <div className="technology" key={icon.title}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={icon.path} />
                  </svg>
                  {icon.title}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Design() {
  const [tone, setTone] = useState(0);
  const [weight, setWeight] = useState(560);
  const colors = ["#96dbff", "#c5adff", "#66f6d5"];
  return (
    <div className="demo type">
      <div
        className="sample"
        style={{ color: colors[tone], fontWeight: weight }}
      >
        Aa
      </div>
      <div className="swatches">
        {["Sky", "Lilac", "Mint"].map((color, i) => (
          <button
            key={color}
            aria-label={color}
            aria-pressed={tone === i}
            style={{ backgroundColor: colors[i] }}
            onClick={() => setTone(i)}
          />
        ))}
        <input
          aria-label="Font weight"
          type="range"
          min="200"
          max="900"
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

function Responsive() {
  const [device, setDevice] = useState(0);
  return (
    <div className="demo responsive">
      <div className={"mini device" + device} aria-hidden="true">
        <b />
        <i />
        <i />
        <i />
      </div>
      <div className="switcher">
        {[Monitor, Tablet, Smartphone].map((Icon, i) => (
          <button
            key={i}
            aria-label={["Desktop", "Tablet", "Phone"][i]}
            aria-pressed={device === i}
            onClick={() => setDevice(i)}
          >
            <Icon />
          </button>
        ))}
      </div>
    </div>
  );
}

function Automation() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className={"demo auto " + (enabled ? "on" : "")}>
      <div className="flow" aria-hidden="true">
        <Mail />
        <i />
        <Database />
        <i />
        <Bell />
      </div>
      <button
        role="switch"
        aria-label="Lead alerts demo"
        aria-checked={enabled}
        onClick={() => setEnabled(!enabled)}
      >
        Lead alerts <span />
      </button>
    </div>
  );
}

const questions = [
  [
    "How much will my project cost?",
    "A five-page site and a booking system need different amounts of design and development. Share your pages, features and any existing tools so we can prepare an itemized quote.",
  ],
  [
    "Can you improve my existing website?",
    "Yes. Send the link and tell us where people get stuck. We can update individual pages, fix mobile layouts or plan a full redesign.",
  ],
  [
    "Can I update content myself?",
    "Yes. We can set up an editor for the parts you change often, such as services, prices and articles, and show you how to publish changes.",
  ],
  [
    "What do I need to get started?",
    "A short description of your business and what you want visitors to do is enough. If you already have a logo, copy or examples you like, include those too.",
  ],
];
const options = [
  { name: "New website", icon: Globe },
  { name: "Redesign", icon: PenTool },
  { name: "Online store", icon: ShoppingBag },
  { name: "Web app", icon: Blocks },
  { name: "API integration", icon: Cable },
  { name: "Automation", icon: Workflow },
];
function Planner() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const brief = [
    "Hello Orin,",
    needs.length
      ? "I’d like to discuss the following services.\n" +
        needs.map((item) => "• " + item).join("\n")
      : "I’d like to discuss a project.",
    notes.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");
  return (
    <section id="planner" className="wrap split illuminated">
      <div>
        <div className="eyebrow">Project planner</div>
        <h2>
          What are you
          <br />
          looking to build?
        </h2>
        <p>
          Pick the pieces you need. We’ll put your selections into an email
          draft you can review before sending.
        </p>
      </div>
      <div className="brief pane">
        <div className="brief-title">
          <h3>Choose services</h3>
          <span role="status">
            <b key={needs.length}>{needs.length}</b> selected
          </span>
        </div>
        <div className="choices">
          {options.map(({ name: item, icon: Icon }) => {
            const selected = needs.includes(item);
            return (
              <button
                className="choice"
                key={item}
                aria-pressed={selected}
                onClick={() =>
                  setNeeds(
                    selected
                      ? needs.filter((n) => n !== item)
                      : [...needs, item],
                  )
                }
              >
                <Icon aria-hidden="true" />
                {item}
                <span className="mark" aria-hidden="true">
                  <Plus />
                  <Check />
                </span>
              </button>
            );
          })}
        </div>
        <label htmlFor="notes">
          Project details <small>{notes.length} / 700</small>
        </label>
        <textarea
          id="notes"
          maxLength={700}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What should it do? Any deadlines or budget in mind?"
        />
        <a
          className="btn primary"
          href={
            "mailto:" +
            email +
            "?subject=Project%20brief&body=" +
            encodeURIComponent(brief)
          }
        >
          Create email draft <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Contact({
  popup,
}: {
  popup: React.RefObject<HTMLDialogElement | null>;
}) {
  const [label, setLabel] = useState("Copy email");
  const copied = label === "Copied";
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setLabel("Copy email"), 2200);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Select the address above to copy");
    }
  }
  return (
    <dialog
      aria-labelledby="contact-title"
      ref={popup}
      onClose={() => setLabel("Copy email")}
      onClick={(e) => {
        if (e.target === popup.current) popup.current.close();
      }}
    >
      <div className="inner">
        <button
          aria-label="Close"
          className="close"
          onClick={() => popup.current?.close()}
        >
          <X />
        </button>
        <div className="mail-art" aria-hidden="true">
          <div>
            <Mail />
          </div>
        </div>
        <h2 id="contact-title">Let’s talk</h2>
        <p>
          Tell us what you’d like to build, your timeline and any budget you
          have in mind.
        </p>
        <div className="address">
          <strong>{email}</strong>
          <button
            className="copy-address"
            onClick={copy}
            aria-live="polite"
            data-copied={copied}
          >
            <span key={label}>
              {copied ? <Check /> : <Copy />}
              {label}
            </span>
          </button>
        </div>
        <a
          className="btn primary"
          href={"mailto:" + email + "?subject=New%20project"}
        >
          Email us <ArrowUpRight />
        </a>
        <a
          className="plan-link"
          href="#planner"
          onClick={() => popup.current?.close()}
        >
          <ListChecks />
          Use the project planner <ArrowRight />
        </a>
      </div>
    </dialog>
  );
}

const phases = [Compass, PenTool, CodeXml, Rocket];
const outcomes = [
  "Project brief and estimate",
  "Clickable prototype",
  "Working preview",
  "Live site and editing guide",
];
const topics = [Wallet, RefreshCw, FilePenLine, ListChecks];

function Process() {
  const [active, setActive] = useState(0);
  const Graphic = phases[active];
  return (
    <section id="process" className="wrap illuminated">
      <div className="eyebrow">Process</div>
      <h2>How we work</h2>
      <div className="journey">
        <div className="stages" role="group" aria-label="Project stages">
          {steps.map(([title], i) => {
            const Icon = phases[i];
            return (
              <button
                key={title}
                aria-controls="stage-info"
                aria-pressed={active === i}
                className="pane stage"
                onClick={() => setActive(i)}
              >
                <span className="keycap">
                  <Icon />
                </span>
                <span>
                  <small>Step 0{i + 1}</small>
                  {title}
                </span>
                <ArrowRight />
              </button>
            );
          })}
        </div>
        <div className="pane showcase" id="stage-info" aria-live="polite">
          <div className="orbit" aria-hidden="true">
            <div key={active}>
              <Graphic />
            </div>
          </div>
          <div className="description" key={active}>
            <h3>{steps[active][0]}</h3>
            <p>{steps[active][1]}</p>
          </div>
          <div className="outcome">
            <Check size={18} />
            {outcomes[active]}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ({ contact }: { contact: () => void }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="wrap illuminated">
      <div className="eyebrow">FAQ</div>
      <h2>Common questions</h2>
      <div className="answers">
        <div className="pane ask">
          <div className="chat-art" aria-hidden="true">
            <MessageCircle />
            <span>•••</span>
          </div>
          <h3>Still curious?</h3>
          <p>Tell us a little about your project and ask us directly.</p>
          <button className="btn primary" onClick={contact}>
            Ask Orin <ArrowUpRight />
          </button>
        </div>
        <div className="questions">
          {questions.map(([q, a], i) => {
            const Icon = topics[i];
            return (
              <div className="pane question" key={q}>
                <h3>
                  <button
                    aria-expanded={open === i}
                    aria-controls={"answer-" + i}
                    onClick={() => setOpen(open === i ? -1 : i)}
                  >
                    <Icon />
                    {q}
                    <Plus />
                  </button>
                </h3>
                <div
                  className="answer"
                  id={"answer-" + i}
                  aria-hidden={open !== i}
                >
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Flight() {
  return (
    <svg className="flight" viewBox="0 0 440 320" aria-hidden="true">
      <defs>
        <linearGradient id="wing" x1="0" y1="0" x2=".7" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".52" stopColor="#b9e5ff" stopOpacity=".95" />
          <stop offset="1" stopColor="#4789ff" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="fold" x1="1" y1="0" x2=".3" y2="1">
          <stop stopColor="#c4ffff" />
          <stop offset=".42" stopColor="#549dff" />
          <stop offset="1" stopColor="#1347d6" />
        </linearGradient>
      </defs>
      <path
        className="trail"
        d="M12 266C104 323 178 236 123 213C67 189 82 296 219 181"
        fill="none"
        stroke="#a5eaff"
        strokeWidth="2.5"
        strokeDasharray="5 10"
        strokeLinecap="round"
      />
      <g className="plane" strokeLinejoin="round" strokeWidth="2">
        <path
          d="M139 132L361 48L311 234L225 185L198 215L182 158Z"
          fill="#2168ea"
          stroke="#62e3ff"
        />
        <path
          d="M185 155L360 43L196 211L185 157Z"
          fill="url(#fold)"
          stroke="#96dfff"
        />
        <path
          d="M196 211L216 174L357 47L248 185Z"
          fill="#164ab1"
          stroke="#7fbfff"
        />
        <path
          d="M134 126Q124 121 138 116L356 41Q368 37 364 53L314 223Q311 235 301 228L214 174L328 67L185 156Z"
          fill="url(#wing)"
          stroke="#e0fbff"
        />
        <path
          d="M214 174L328 67L185 156L196 211Z"
          fill="url(#fold)"
          stroke="#8fdfff"
        />
        <path
          d="M216 173L308 229L363 48"
          fill="none"
          stroke="#b8ffff"
          strokeWidth="3"
        />
      </g>
      <g className="glints" fill="#e1ffff">
        <path d="M117 42l3 13 12 3-12 3-3 13-3-13-12-3 12-3Z" />
        <path d="M372 180l2 10 10 2-10 2-2 10-2-10-10-2 10-2Z" />
        <circle cx="273" cy="267" r="3" />
        <circle cx="68" cy="154" r="3" />
      </g>
    </svg>
  );
}

function Closing({ contact }: { contact: () => void }) {
  return (
    <section className="wrap cta">
      <div className="pane invitation">
        <div>
          <div className="status">
            <i />
            Available for new projects
          </div>
          <h2>
            Have a project
            <br />
            <span>in mind?</span>
          </h2>
          <div className="actions">
            <button className="btn primary" onClick={contact}>
              Start a project <ArrowUpRight />
            </button>
            <a className="btn" href="#planner">
              <ListChecks />
              Project planner
            </a>
          </div>
        </div>
        <Flight />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="wrap">
      <div className="footer-main">
        <div className="signature">
          <Brand />
          <p>Web design, development and custom software.</p>
        </div>
        <div className="footer-links" role="navigation" aria-label="Footer">
          {sections.slice(1).map((name) => (
            <a key={name} href={"#" + name.toLowerCase()}>
              {name}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
        <a className="footer-email" href={"mailto:" + email}>
          <span className="keycap">
            <Mail />
          </span>
          <span>
            <small>Get in touch</small>
            {email}
          </span>
          <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="footer-base">
        <small>© {new Date().getFullYear()} Orin</small>
        <a href="#home">
          Back to top{" "}
          <span>
            <ArrowUp size={17} />
          </span>
        </a>
      </div>
    </footer>
  );
}

function Particles() {
  // Stable positions keep the field from jumping when the page re-renders.
  let seed = 37;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return (
    <div className="particles" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => (
        <i
          key={i}
          style={
            {
              left: random() * 100 + "%",
              top: random() * 100 + "%",
              width: 1 + random() ** 2 * 2.6 + "px",
              "--sway": random() * 76 - 38 + "px",
              "--lift": -35 - random() * 85 + "px",
              animationDuration: 13 + random() * 17 + "s",
              animationDelay: -random() * 60 + "s",
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function App() {
  const popup = useRef<HTMLDialogElement>(null);
  const contact = () => popup.current?.showModal();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          observer.unobserve(entry.target);
        }
      }),
    );
    document
      .querySelectorAll(
        "section > .eyebrow, section > h2, .heading, .services article, .stage, .showcase, .ask, .question, #planner > div, .invitation, .footer-main, .footer-base",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Particles />
      <Header contact={contact} />
      <main>
        <Intro />
        <section className="wrap" id="services">
          <div className="eyebrow">Services</div>
          <div className="heading">
            <h2>What we do</h2>
            <p>
              Try a new font weight, preview a mobile layout or turn on lead
              alerts.
            </p>
          </div>
          <div className="services">
            {services.map(({ Demo, title, text }) => (
              <article key={title}>
                <Demo />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <Process />
        <Planner />
        <FAQ contact={contact} />
        <Closing contact={contact} />
      </main>
      <Footer />
      <Contact popup={popup} />
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
