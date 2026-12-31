/* "Ask my CV": a small, honest search over the lines of the CV.
   It scores every line against the question and quotes the best ones. It never writes an answer itself.
   To update it, edit LINES below: t = the line as written in the CV, f = where it stands, k = extra words that should find it,
   b = optional, below 1 to rank the line lower. */
(function (root) {
  'use strict';

  var LINES = [
    { t: 'I am an AI Developer and a final-year BS Artificial Intelligence student at Dawood University of Engineering & Technology (expected Jun 2027).', f: 'Profile', k: 'who yourself introduce', b: .95 },
    { t: 'At Maaz Technologies, I build conversational AI and automation: chat agents, voice agents, and automatic follow-ups. I also build the interface and the backend around them.', f: 'Profile', k: 'who company employer currently', b: .8 },
    { t: 'I am open to remote roles anywhere and on-site roles in Karachi.', f: 'Profile', k: 'available hire location based where onsite office abroad international' },
    { t: 'State Bank of Pakistan: built an AI chatbot in Node.js. I was responsible for the Retrieval-Augmented Generation (RAG) pipeline from start to finish.', f: 'Experience, Maaz Technologies', k: 'ship client bank finance government retrieval production' },
    { t: 'OmniChatStack (omnichatstack.com), a live Software as a Service (SaaS) product with more than 250 users: I build its AI and automation, including the chatbot, the voice agent, automatic follow-ups, and replies to leads from Click-to-WhatsApp ads.', f: 'Experience, Maaz Technologies', k: 'ship call customer support production website startup built chat' },
    { t: 'Designed the current UI/UX of OmniChatStack and built backend features for it in Node.js.', f: 'Experience, Maaz Technologies', k: 'design designer interface frontend web figma' },
    { t: 'AI Developer, Sep 2026 - Present', f: 'Experience, Maaz Technologies', k: 'job title current currently employer company maaz technologies experience career history' },
    { t: 'Artificial Intelligence Intern, Jul 2026 - Aug 2026', f: 'Experience, Maaz Technologies', k: 'job internship maaz technologies experience career history' },
    { t: 'Built RAG pipelines and contributed to backend services in Node.js.', f: 'Experience, internship at Maaz Technologies', k: 'intern internship retrieval' },
    { t: 'Automated web scraping and data ingestion workflows.', f: 'Experience, internship at Maaz Technologies', k: 'intern internship scrape crawler automation etl' },
    { t: 'Promoted after the internship.', f: 'Experience, internship at Maaz Technologies', k: 'intern promotion', b: .6 },
    { t: 'Ustad: Socratic Multi-Agent AI Tutoring App. Developed the app with Python.', f: 'Projects, final-year project', k: 'fyp mobile education teacher student android ios thesis' },
    { t: 'It runs fully offline on a single smartphone and uses a quantized Gemma E2B model on the phone’s built-in GPU, so no internet connection or external hardware is required.', f: 'Projects, Ustad', k: 'edge device local mobile fyp privacy ustad' },
    { t: 'Created a complete tutoring environment for Sindh Board Class 9 and Class 10 Mathematics and Physics, with simulations, graphs, quizzes, and dashboards for teachers and students.', f: 'Projects, Ustad', k: 'maths education school fyp ustad' },
    { t: 'AI: Conversational AI, Voice Agents (Gemini Live), AI Agents, Large Language Models (LLM), Retrieval-Augmented Generation (RAG), MCP, LangChain, LangGraph, Ollama, Computer Vision', f: 'Technical skills', k: 'ml machine deep opencv gpt openai prompt generative' },
    { t: 'Frontend and Backend: React, Node.js, Express, FastAPI, UI/UX design', f: 'Technical skills', k: 'api web server mern fullstack' },
    { t: 'Tools: Docker, Git', f: 'Technical skills', k: 'devops container github' },
    { t: 'Languages and Databases: Python, JavaScript, SQL, MongoDB, SQLite, Qdrant (vector database)', f: 'Technical skills', k: 'programming code coding nosql embedding' },
    { t: 'Bachelor of Science in Artificial Intelligence, Sep 2023 - Jun 2027 (Expected), Dawood University of Engineering & Technology (DUET)', f: 'Education', k: 'graduate graduation university college study degree finish bs semester' },
    { t: 'Supervised Machine Learning: Regression and Classification, DeepLearning.AI', f: 'Certifications', k: 'certificate certified course andrew' },
    { t: 'Claude Code in Action, Anthropic', f: 'Certifications', k: 'certificate certified course' },
    { t: 'Google AI Essentials, Google', f: 'Certifications', k: 'certificate certified course' },
    { t: 'IT Automation with Python, Google', f: 'Certifications', k: 'certificate certified course' },
    { t: '3rd Place, Vibe Coding Competition, PROCOM’26 (FAST University). Competed against more than 30 teams, using AI coding agents and prompt orchestration under intense time constraints.', f: 'Honours and awards', k: 'award prize hackathon win won contest achievement third' },
    { t: 'shayankhanofficial01@gmail.com, linkedin.com/in/shayan-ali-khan-ai, github.com/ShayanAliKhan01', f: 'Contact', k: 'portfolio email mail contact reach message number linkedin github hire interview' }
  ];

  /* words that say the same thing: the left one also looks for the right ones */
  var SAME = {
    shipped: 'ship deliver live', ship: 'deliver live', launch: 'ship live deliver', deployed: 'ship live production', deploy: 'ship live production', released: 'ship live',
    remotely: 'remote', home: 'remote', abroad: 'remote international', overseas: 'remote international', freelance: 'remote', relocate: 'relocate islamabad', move: 'relocate',
    hire: 'open remote', hiring: 'open remote', available: 'open remote', availability: 'open remote', job: 'role', jobs: 'role', position: 'role',
    where: 'where karachi', located: 'where karachi', location: 'where karachi', city: 'karachi islamabad', country: 'pakistan karachi',
    graduate: 'graduate expected', graduating: 'graduate expected', graduation: 'graduate expected', studying: 'study degree university', study: 'degree university', studied: 'study degree university', education: 'university degree', qualification: 'degree university',
    llms: 'llm language', gpt: 'llm', chatgpt: 'llm', genai: 'generative', ml: 'machine learning', ai: '', database: 'database', db: 'database', cloud: '', aws: '', frontend: 'frontend react interface', ui: 'interface frontend react', backend: 'backend nodejs fastapi', mern: 'mern react',
    app: 'mobile smartphone', android: 'mobile smartphone', phone: 'smartphone', offline: 'offline internet', internet: 'offline',
    call: 'voice', calls: 'voice', speech: 'voice', talk: 'voice', chatbots: 'chatbot', bot: 'chatbot chat', bots: 'chatbot chat', whatsapp: 'whatsapp',
    award: 'award competition', awards: 'award competition', prize: 'award competition', hackathon: 'hackathon competition', certificate: 'certificate', certification: 'certificate', certifications: 'certificate', courses: 'course',
    scraping: 'scraping', automation: 'automation automated workflow', automate: 'automation automated workflow', workflow: 'workflow automation', fyp: 'fyp ustad', tutor: 'ustad tutoring', teaching: 'ustad tutoring',
    hi: 'who', hello: 'who', salam: 'who', hey: 'who', intern: 'intern internship', internship: 'intern', employer: 'company maaz', company: 'company maaz', users: 'user', customers: 'customer user', programming: 'programming python', languages: 'programming python', language: 'programming python'
  };
  var STOP = words('a about an and any are as at be been but by can could did do does doing done expect for from get give got had has have how i if in into is it its just know let like many me much my no not of on or our please say should so some tell than that the their them then there these they thing things this to up us used using want was we were what when which will with would you your yours ever ok also too more most very shayan ali khan');
  /* words that fit almost any line: they may support a match but never make one alone */
  var WEAK = words('experience experienced work worked working skill skills project projects build built builds develop developed developer year years tool tools use make made create created ai system good familiar background knowledge expert role roles stack framework learn learning features');

  function words(s) { var o = {}; s.split(' ').forEach(function (w) { o[w] = 1; }); return o; }

  function clean(s) {
    return s.toLowerCase().replace(/[’']/g, '').replace(/final[\s-]year project/g, 'fyp').replace(/(phone|contact|mobile|whatsapp) number/g, 'contact').replace(/node\.?\s?js/g, 'nodejs').replace(/react\.?js/g, 'react').replace(/express\.?js/g, 'express').replace(/full[\s-]stack/g, 'fullstack')
      .replace(/on[\s-]site/g, 'onsite').replace(/open ai/g, 'openai').replace(/front[\s-]end/g, 'frontend').replace(/back[\s-]end/g, 'backend').replace(/google cloud( platform)?/g, 'google cloud gcp').replace(/c\+\+/g, 'cplusplus').replace(/c#/g, 'csharp');
  }
  function split(s) { return clean(s).match(/[a-z0-9]+/g) || []; }
  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 5 && /ing$/.test(w)) w = w.slice(0, -3);
    else if (w.length > 4 && /ed$/.test(w)) w = w.slice(0, -2);
    else if (w.length > 3 && /[^su]s$/.test(w)) w = w.slice(0, -1);
    if (/([^ls])\1$/.test(w)) w = w.slice(0, -1);
    return w.length > 4 ? w.replace(/e$/, '') : w;
  }

  var DF = {}, N = LINES.length;
  LINES.forEach(function (l) {
    l.words = {};
    split(l.t).forEach(function (w) { l.words[stem(w)] = 1; });
    split(l.k).forEach(function (w) { var s = stem(w); if (!l.words[s]) l.words[s] = .8; });
    for (var w in l.words) DF[w] = (DF[w] || 0) + 1;
  });
  var WEAKS = {};
  for (var w in WEAK) WEAKS[stem(w)] = 1;

  function find(question) {
    var terms = {}, unknown = [], strong = false;
    split(question).forEach(function (w) {
      if (STOP[w]) return;
      var s = stem(w), known = !!DF[s];
      if (known) terms[s] = 1;
      (SAME[w] || '').split(' ').forEach(function (x) {
        x = x && stem(x);
        if (x && DF[x]) { known = true; terms[x] = Math.max(terms[x] || 0, .75); }
      });
      if (!known && !(w in SAME) && !WEAK[w]) unknown.push(w);
      if (known && !WEAKS[s]) strong = true;
    });
    var hits = [];
    if (strong || !unknown.length) {
      LINES.forEach(function (l, i) {
        var score = 0, on = {}, solid = false;
        for (var t in terms) {
          if (!l.words[t]) continue;
          score += terms[t] * l.words[t] * Math.log(1 + N / DF[t]) * (WEAKS[t] ? .25 : 1);
          on[t] = 1;
          if (!WEAKS[t]) solid = true;
        }
        if (score && (solid || !strong)) hits.push({ i: i, score: score * (l.b || 1), on: on });
      });
    }
    hits.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    hits = hits.filter(function (h) { return h.score >= hits[0].score * .5; }).slice(0, 3);
    return {
      unknown: unknown,
      lines: hits.map(function (h) {
        var l = LINES[h.i];
        return { from: l.f, parts: mark(l.t, h.on) };
      })
    };
  }

  /* cut a line into plain and matched pieces */
  function mark(text, on) {
    var out = [];
    (text.match(/Node\.js|Full-Stack|Google Cloud Platform|[A-Za-z0-9’]+|[^A-Za-z0-9’]+/g) || []).forEach(function (p) {
      var hit = /[A-Za-z0-9]/.test(p) && split(p).some(function (w) { return on[stem(w)] && !STOP[w]; });
      var last = out[out.length - 1];
      if (last && last.hit === hit) last.text += p; else out.push({ text: p, hit: hit });
    });
    return out;
  }

  root.CV = { find: find, lines: LINES };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.CV;
})(typeof window !== 'undefined' ? window : globalThis);
