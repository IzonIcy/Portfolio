export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  year: number;
  repo: string;
  stack: string[];
  problem: string;
  decisions: { title: string; body: string }[];
  result: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "mist",
    title: "Mist",
    summary:
      "A tiling window manager for macOS, written in Swift with no third-party dependencies.",
    year: 2025,
    repo: "https://github.com/IzonIcy/Mist",
    stack: ["Swift", "SwiftPM", "Accessibility API", "CGEventTap"],
    problem:
      "The macOS tiling window managers that exist are closed source, unmaintained, or large C codebases. I wanted one I could read end to end, where the config model is checked instead of stringly typed.",
    decisions: [
      {
        title: "Two targets, one boundary",
        body: "MistCore holds the logic without opening a window. Config parsing, layout, and the engine run headlessly, so they are testable without a window on screen. Accessibility discovery and the event tap live in MistCore too, but they need the AX permission and a logged-in desktop, so the 108 tests stay on the pure half. The app target is a thin menu-bar shell.",
      },
      {
        title: "Reconcile, do not diff objects",
        body: "Windows, displays, and workspaces are stores keyed by stable ids. Each scan reconciles the live window list against the store. A window that vanished between plan and apply is handled by the next pass, not by a special case.",
      },
      {
        title: "Fail at parse time",
        body: "Unknown config keys, modifiers, and binding names throw invalidConfiguration with the offending value quoted. A hotkey that cannot fire should never bind silently, which is how a typo used to look like a working config.",
      },
    ],
    result:
      "Scan, reconcile, tile, and apply works against real windows. Float and directional focus hotkeys run through a CGEventTap, config hot-reloads live, and 108 tests cover the pure half.",
  },
  {
    slug: "lumicomp",
    title: "LumiComp",
    summary:
      "A C compiler written in C, with lexing, preprocessing, parsing, semantic analysis, and IR generation.",
    year: 2025,
    repo: "https://github.com/IzonIcy/LumiComp",
    stack: ["C11", "Make", "clang analyzer", "ASan/UBSan", "libFuzzer"],
    problem:
      "I wanted to know how a compiler actually gets from source bytes to a lower-level representation, rather than reading about the phases. Writing one forces you to confront the parts a diagram hides.",
    decisions: [
      {
        title: "One stage, one file",
        body: "Lexer, preprocessor, parser, semantic pass, and codegen each own a file with a narrow interface. Adding a construct touches the stage that owns it instead of threading state through the pipeline.",
      },
      {
        title: "Golden IR diffs",
        body: "Codegen output is checked in and diffed. An intentional lowering change is a readable diff, and an accidental one is impossible to miss. Regenerating is a deliberate flag, not the default.",
      },
      {
        title: "Fuzz the error paths",
        body: "Parser error recovery is where a compiler crashes, so there is a standalone ASan/UBSan harness and a libFuzzer target. The parser is exercised on garbage on purpose.",
      },
    ],
    result:
      "It compiles a meaningful C subset with source-located diagnostics. make verify runs the smoke suites, golden diffs, a clang comparison, and static analysis; CI runs the compiler matrix on clang and gcc.",
  },
  {
    slug: "lumi-term",
    title: "Lumi-Term",
    summary:
      "A GPU-accelerated terminal emulator in Rust with a real PTY and VT parsing.",
    year: 2026,
    repo: "https://github.com/IzonIcy/LumiTerm",
    stack: ["Rust", "egui", "portable-pty", "vt100", "C bridge"],
    problem:
      "The terminal is the tool I use most and understand least. Building one was the fastest way to learn what happens between a keystroke and a character appearing on screen.",
    decisions: [
      {
        title: "Real PTY, no fake shell",
        body: "The emulator spawns the actual login shell through a PTY. That means job control, signals, and full-screen programs work because the shell is real, not because they were simulated.",
      },
      {
        title: "Parse with a crate, render yourself",
        body: "Escape sequences are parsed by vt100 so the effort goes into screen state and rendering instead of reimplementing a parser as a first project. The rendering, scrollback search, and span coalescing are mine.",
      },
      {
        title: "Chrome state in Rust",
        body: "Tab and window chrome state lives in chrome.rs, a plain Rust module with no FFI. It holds the active tab and the maximized flag, and it passes the tab count in on every read, so closing a tab cannot leave a stale count. The state machine is unit tested, and the old C bridge is gone.",
      },
    ],
    result:
      "78 tests cover config loading, PTY lifecycle, scroll saturation, scrollback search, wide characters, and SGR span handling. The screen renders through egui, and tabs, scrollback search, and the agent sidebar are wired to keys.",
  },
  {
    slug: "fabops-sentinel",
    title: "FabOps Sentinel",
    summary:
      "A vision monitoring app for 3D printers, laser cutters, and CNC machines that texts you when a job goes wrong.",
    year: 2026,
    repo: "https://github.com/IzonIcy/fabops-sentinel",
    stack: ["FastAPI", "SQLite", "Next.js", "Ollama", "Twilio"],
    problem:
      "A nine hour print fails at hour six and nobody is standing there. The cameras I could buy alert on motion or temperature, which is not the same question as whether the part looks wrong.",
    decisions: [
      {
        title: "The vision endpoint is a URL",
        body: "The call is plain OpenAI chat completions, so a hosted provider and an Ollama box on the shop network are the same code path with a different base URL. Frames from someone's workshop do not have to leave the building to get judged.",
      },
      {
        title: "Closed by default",
        body: "With a token configured, every API route wants a bearer header. Without one, the API serves loopback clients and rejects everything else with a 503, so a port left open by accident is not an open API. The debug routes stay off unless an environment variable turns them on, and analysis is rate limited per client.",
      },
      {
        title: "The dashboard polls",
        body: "The dashboard home reads from the API on a timer instead of holding a socket. It is one less connection to lose on a shop network, and it keeps the backend a plain request and response service. The other views fetch when they open.",
      },
    ],
    result:
      "A frame goes to the model every few seconds, a warning or stop verdict opens an incident, saves the frame, and fires an SMS, and the dashboard shows the session as it runs. The stack starts with docker compose up. The first recorded baseline is 10 of 12 frames on Apple's on-device model, and both misses are spaghetti frames it called clean.",
  },
  {
    slug: "ai-chef",
    title: "Ai-Chef",
    summary:
      "A terminal app that turns the ingredients in your kitchen into recipes you can cook now, plus a week of meals.",
    year: 2026,
    repo: "https://github.com/IzonIcy/Ai-Chef",
    stack: ["Python", "Rich", "pytest", "OpenAI API"],
    problem:
      "Recipe search starts from a recipe and works backwards to a shopping list. The moment I actually need help is standing in front of three ingredients with no plan, and every tool wanted me to know the dish already.",
    decisions: [
      {
        title: "Show the gap, not just the match",
        body: "The finder answers two questions in one table: what you can cook right now, and what each remaining recipe is still missing. A list of near misses with the missing ingredient next to each one is more useful than a list of exact hits.",
      },
      {
        title: "The no-key path is a real path",
        body: "Search, the pantry, the meal plan, and the grocery export work with no API key at all. The three AI features say they need a key and return to the menu, so a missing key never leaves the app half way through an action.",
      },
      {
        title: "A local endpoint is the same shape",
        body: "OPENAI_BASE_URL points the AI features at any OpenAI-compatible server, Ollama included. Running it offline is a setting, not a fork.",
      },
    ],
    result:
      "A menu driven app with pantry tracking, a weekly plan, and grocery exports to CSV and Markdown, with 252 tests behind it. Matching folds plurals and cut words, so chicken breast finds chicken, and the built-in library is 19 recipes.",
  },
  {
    slug: "cloud-spend-planning-desk",
    title: "infrastructure-cost-visualizer",
    summary:
      "A cloud cost estimator that answers one what-if in seconds, with no install and no build step.",
    year: 2026,
    repo: "https://github.com/IzonIcy/infrastructure-cost-visualizer",
    stack: ["JavaScript", "Vitest", "Vercel"],
    problem:
      "A launch budget lives in a spreadsheet until someone asks what happens if we move this service to reserved capacity, and then it is an afternoon of editing cells. The provider calculators want a region and a SKU per line before they tell you anything.",
    decisions: [
      {
        title: "Nothing to build",
        body: "index.html opens from a checkout, and the same files are what Vercel serves. There is no dev server and no bundle, so what I test locally is what the URL runs.",
      },
      {
        title: "Prices in one module",
        body: "The pricing multipliers and exchange rates live in calc.js and nowhere else. The unit tests import that module, so the numbers the tests prove are the numbers the browser uses, and the README says which ones are planning figures rather than provider rates.",
      },
      {
        title: "Inference next to GPUs",
        body: "Hosted per-token inference and rented GPU hours sit in the same worksheet with a break-even token volume, because the choice between them is a volume question and a spreadsheet makes it look like a price question.",
      },
    ],
    result:
      "Editable line items, On-Demand, Reserved, and Spot side by side, a 12 month projection with a growth rate, a budget readout, three currencies, URL-shareable scenarios, and CSV export. The rates are planning figures, so it needs a quote before the number goes in front of finance.",
  },
  {
    slug: "unheard-voices",
    title: "UnHeard-Voices",
    summary:
      "An interactive timeline and constellation of 60 events that mainstream history tends to skip.",
    year: 2026,
    repo: "https://github.com/IzonIcy/UnHeard-Voices",
    stack: ["React", "Canvas 2D", "Vite", "Vitest"],
    problem:
      "A listicle of overlooked history reads the same as any other list. I wanted to see the shape of it, which decades are dense and which are empty, in a view that draws itself rather than a charting library doing it.",
    decisions: [
      {
        title: "Draw it, do not chart it",
        body: "One canvas component draws both the timeline and the constellation, so the two views share the backing store, the redraw scheduling, and the pointer handling instead of meeting at an abstraction the library chose.",
      },
      {
        title: "Layout from identity, not from the filter",
        body: "Constellation positions come from a hash of the event id, never from the current filter, so hiding a category does not reshuffle the graph under the cursor. The layout is a pure function and the test can check it without a canvas.",
      },
      {
        title: "The URL is the state",
        body: "Search, categories, and the selected event survive as query parameters written with replaceState. A view is shareable, the back button behaves, and there is no saved state to sync.",
      },
    ],
    result:
      "60 events from 1712 to 2025 with search, category filters, a detail panel, and two views, live on Vercel. The dataset has a schema test bounding the years, and rendering is tuned for 60 events with no virtualization.",
  },
];

export const caseStudyBySlug = new Map(caseStudies.map((study) => [study.slug, study]));
