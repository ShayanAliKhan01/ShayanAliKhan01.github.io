/* "Ask my CV": short written answers to the questions people ask before they hire someone. It is not an AI and never makes anything up.
   RULES are tried from top to bottom and the first one that fits answers. When the CV changes, update the answers here too. */
(function (root) {
  'use strict';

  /* what the CV names, with the ways people write it */
  var KNOWN = [
    ['Python', /\bpython\b/], ['JavaScript', /\b(javascript|js)\b/], ['React', /\breact(js)?\b/], ['Node.js', /\bnode(js)?\b/], ['Express', /\bexpress(js)?\b/], ['FastAPI', /\bfast ?api\b/],
    ['MongoDB', /\bmongo(db)?\b/], ['SQL', /\bsql\b/], ['SQLite', /\bsqlite\b/], ['Qdrant', /\b(qdrant|vector (db|database|store)s?)\b/], ['Docker', /\bdocker\b/], ['Git', /\bgit\b/],
    ['MCP', /\b(mcp|model context protocol)\b/], ['Ollama', /\bollama\b/], ['LangChain', /\blang ?chain\b/], ['LangGraph', /\blang ?graph\b/], ['Gemini Live', /\bgemini\b/], ['computer vision', /\bcomputer vision\b/]
  ];
  /* what people often ask for and the CV does not name */
  var ABSENT = [
    ['AWS', /\b(aws|amazon web services)\b/], ['Azure', /\bazure\b/], ['Google Cloud', /\b(gcp|google cloud)\b/], ['cloud hosting', /\bcloud\b/], ['Kubernetes', /\b(kubernetes|k8s)\b/], ['Java', /\bjava\b/], ['C++', /\bcplusplus\b/], ['C#', /\bcsharp\b/], ['.NET', /\bdotnet\b/],
    ['PHP', /\b(php|laravel)\b/], ['WordPress', /\bwordpress\b/], ['Go', /\bgolang\b/], ['Rust', /\brust\b/], ['Ruby', /\b(ruby|rails)\b/], ['Django', /\bdjango\b/], ['Flask', /\bflask\b/], ['Flutter', /\bflutter\b/], ['React Native', /\breact native\b/], ['Swift', /\bswift\b/], ['Kotlin', /\bkotlin\b/],
    ['Angular', /\bangular\b/], ['Vue', /\bvue(js)?\b/], ['PostgreSQL', /\b(postgres|postgresql)\b/], ['MySQL', /\bmysql\b/], ['Redis', /\bredis\b/], ['PyTorch', /\bpytorch\b/], ['TensorFlow', /\btensorflow\b/], ['n8n', /\bn8n\b/], ['Zapier', /\bzapier\b/],
    ['CrewAI', /\bcrew ?ai\b/], ['LlamaIndex', /\bllama ?index\b/], ['Figma', /\bfigma\b/], ['Shopify', /\bshopify\b/], ['blockchain', /\b(blockchain|web3|solidity)\b/]
  ];

  /* where a skill was used, when there is a short way to say it */
  var PROOF = { 'Python': 'Yes. I built Ustad with it, my final-year project.', 'Node.js': 'Yes. I use it for my backend work on OmniChatStack.', 'React': 'Yes. I use it for my interface work on OmniChatStack.', 'Docker': 'Yes. I use it to run projects on my own computer.' };

  var OMNI = ['See OmniChatStack', 'https://omnichatstack.com'], USTAD = ['Try the web preview', 'https://ustad-lime.vercel.app'], CV = ['Download my CV', 'assets/Shayan-Ali-Khan-CV.pdf'], LINKEDIN = ['LinkedIn', 'https://www.linkedin.com/in/shayan-ali-khan-ai'], GITHUB = ['GitHub', 'https://github.com/ShayanAliKhan01'];

  var RULES = [
    [/\b(call me|call you|ring me|ring you)\b/, 'Gladly. Write to me with a time that suits you and we will set up a call.', 'mail'],
    [/\bwhy (should|would|you)\b/, 'Because my AI is already in use: OmniChatStack is live with more than 250 users, and I built a chatbot for the State Bank of Pakistan.'],
    [/\bwhere (do|are|is|you)\b(?!.*\b(study|studying|work)\b)|\b(located|location|timezone|time zone)\b/, 'I live in Karachi, Pakistan, and I am open to remote work anywhere.'],
    [/^(so )?what (do|can) you do\b|\bwhat is your (job|role)\b/, 'I build AI that talks to people: chat agents, voice agents and automatic follow-ups. I also build the interface and the backend around it.'],
    [/\b(machine learning|ml)\b/, 'Yes. I study artificial intelligence, and I finished the Supervised Machine Learning course from DeepLearning.AI. At work I mostly build chat and voice agents.'],
    [/\b(do|did) at maaz\b|\bat (work|maaz)\b/, 'I build the AI and automation of OmniChatStack, and I built an AI chatbot for the State Bank of Pakistan.', OMNI],
    [/\bare you (an? )?(ai|bot|robot|real|human|chatgpt|llm)\b|\bis this (an? )?(ai|bot|chatgpt|llm|real)\b/, 'This box is not an AI. It picks from short answers based on my CV.'],
    [/\b(salary|salaries|rates?|price|pricing|cost|charge|budget|pay|compensation|ctc)\b/, 'That depends on the work. Tell me about it and I will give you a clear answer.', 'mail'],
    [/\b(relocate|relocation|relocating|islamabad|move to)\b/, 'Yes, to Islamabad after I graduate in June 2027. Until then I am in Karachi, and open to remote work anywhere.'],
    [/\b(remote|remotely|on ?site|hybrid|freelance|contract|abroad|overseas|international|part time|full time)\b|\bwork from home\b/, 'Yes. I am open to remote roles anywhere, and to on-site roles in Karachi.'],
    [/\b(graduate|graduated|graduating|graduation|degree|university|college|study|studying|studied|student|education|qualifications?|duet|dawood|bachelors?|bs)\b/, 'I graduate in June 2027, with a BS in Artificial Intelligence from Dawood University of Engineering & Technology in Karachi.'],
    [/\b(state bank|sbp|bank|banking|finance|fintech)\b/, 'I built an AI chatbot for the State Bank of Pakistan at Maaz Technologies. I was responsible for retrieval, the part that finds the right passage before the AI answers.'],
    [/\b(ustad|tutor|tutoring|fyp|final year project|thesis|offline|on device|edge|gemma|mobile app|android|ios|quantized|education app)\b/, 'My final-year project is Ustad, a tutor for maths and physics. Its AI model runs on the phone itself, so it works without internet.', USTAD],
    [/\b(voice|phone calls?|calls?|calling|speech|call cent(er|re))\b/, 'Yes. I built the voice agent in OmniChatStack. It picks up phone calls and talks to the caller.', OMNI],
    [/\b(ctwa|click to whatsapp|ads?|follow ?ups?|automations?|automate|automated|workflows?)\b/, 'Yes. In OmniChatStack I build the automatic follow-ups and the replies to people who come from Click-to-WhatsApp ads.', OMNI],
    [/\b(rag|retrieval|knowledge base|embeddings?|semantic search)\b/, 'Yes. I was responsible for retrieval in the State Bank of Pakistan chatbot, from start to finish.'],
    [/\b(ui|ux|uiux|design|designs|designed|designer|front ?end|interfaces?)\b/, 'Yes. I designed the current UI/UX of OmniChatStack, and I build interfaces with React.', OMNI],
    [/\b(full ?stack|back ?end|apis?|servers?|mern)\b/, 'Yes. AI is my main work, and I also build what is around it: Node.js, Express and FastAPI on the backend, React on the front.'],
    [/\b(chat ?bots?|bots?|chat|conversational|whatsapp|agents?|agentic)\b/, 'Yes, that is my main work. I built the chatbot in OmniChatStack and one for the State Bank of Pakistan.', OMNI],
    [/\b(omni ?chat ?stack|omni ?chat)\b/, 'OmniChatStack answers a company’s calls and chats with AI. It is live, with more than 250 users. I build its AI and automation, and I designed its current UI/UX.', OMNI],
    [/\b(scraping|scrape|scraper|crawler|data ingestion)\b/, 'Yes. I automated web scraping and data ingestion during my internship at Maaz Technologies.'],
    [/\b(awards?|prizes?|hackathons?|competitions?|won|procom|achievements?)\b/, 'I came 3rd in the Vibe Coding Competition at PROCOM ’26, FAST University, against more than 30 teams.'],
    [/\b(certificates?|certifications?|certified|courses?)\b/, 'Four: Supervised Machine Learning from DeepLearning.AI, Claude Code in Action from Anthropic, and Google AI Essentials and IT Automation with Python from Google.'],
    [/\b(cv|resume)\b/, 'Here it is, one page.', CV],
    [/\blinkedin\b/, 'Here is my profile.', LINKEDIN],
    [/\b(github|code samples?|source code|repos?|repositories)\b/, 'My public code is on GitHub.', GITHUB],
    [/\b(contact|reach|e ?mail|phone|number|hire|hiring|interview|meet|talk to you|message you|available|availability|join|notice period|start)\b/, 'The best way is email. I read it myself.', 'mail'],
    [/\b(shipped|ship|built|build|made|projects?|portfolio|products?|production|launched|done|worked on)\b/, 'Two products at Maaz Technologies: OmniChatStack, live with more than 250 users, and an AI chatbot for the State Bank of Pakistan. My own project is Ustad, a tutor that works offline.', OMNI],
    [/\b(experience|years?|experienced|senior|junior|interns?|internship|career|history|jobs?|company|employer|maaz|currently|current|work|working)\b/, 'I joined Maaz Technologies as an AI intern in July 2026 and became an AI developer there in September 2026.'],
    [/\b(city|country|karachi|pakistan|based|live in)\b/, 'I live in Karachi, Pakistan, and I am open to remote work anywhere.'],
    [/\b(skills?|stack|tech|technologies|tools?|know|programming languages?|programming|strengths?|good at|best at|speciali[sz]e|llms?|genai|generative|ai)\b/, 'I build chat agents, voice agents and automation. I mostly work with Python, JavaScript, Node.js and React.'],
    [/\b(who|yourself|introduce|about you|name|shayan)\b/, 'I am Shayan, an AI developer in Karachi. I build chat agents, voice agents and automation at Maaz Technologies.'],
    [/^(hi+|hello|hey|salam|assalam.*|aoa|good (morning|evening|afternoon))\b/, 'Hello! Ask me about my work, my skills or where I can work.'],
    [/\b(thanks?|thank you|great|nice|cool|ok|okay|bye)\b/, 'Thank you for reading. If you want to talk, write to me.', 'mail']
  ];

  function clean(s) {
    return ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/c\+\+/g, 'cplusplus').replace(/c#/g, 'csharp').replace(/\.net\b/g, 'dotnet').replace(/\b(node|react|next|vue|express)\.js/g, '$1js').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  }
  function list(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function named(table, q) { return table.filter(function (x) { return x[1].test(q); }).map(function (x) { return x[0]; }); }

  /* gives { text, link: [label, address] or null, mail: true when the visitor should write } */
  function reply(question) {
    var q = clean(question), no = named(ABSENT, q), yes = named(KNOWN, q).filter(function (n) { return !(n === 'React' && no.indexOf('React Native') >= 0); }), i, r;
    if (no.length > 1) no = no.filter(function (n) { return n !== 'cloud hosting'; });
    if (yes.length || no.length) {
      var missing = no.length ? list(no) + (no.length > 1 ? ' are' : ' is') + ' not on my CV.' : '';
      if (yes.length === 1 && !missing && PROOF[yes[0]]) return { text: PROOF[yes[0]], link: null, mail: false };
      if (yes.length) return { text: 'Yes, I have worked with ' + list(yes) + '.' + (missing ? ' ' + missing : ''), link: null, mail: false };
      return { text: missing.charAt(0).toUpperCase() + missing.slice(1) + ' If your project needs it, write to me and we can talk.', link: null, mail: true };
    }
    for (i = 0; i < RULES.length; i++) {
      r = RULES[i]; if (!r[0].test(q.trim())) continue;
      return { text: r[1], link: r[2] && r[2] !== 'mail' ? r[2] : null, mail: r[2] === 'mail' };
    }
    return { text: 'I have no answer to that here. Send it to me and I will reply myself.', link: null, mail: true, unknown: true };
  }

  root.ASK = { reply: reply };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.ASK;
})(typeof window !== 'undefined' ? window : globalThis);
