export const portfolioData = {
  profile: {
    name: "Mohammed Anas R",
    title: "AI/ML Engineer",
    subTitle: "Building Intelligent Systems Together",
    bio: "I'm Mohammed Anas R, an AI/ML student at Nandha Engineering College. I focus on developing machine learning pipelines, RAG document search systems, and data analytics. Currently, I lead UI/UX design workflows and AI projects.",
    resumeUrl: "/Anas_Resume_.pdf",
    githubUrl: "https://github.com/anassan05",
    linkedinUrl: "https://www.linkedin.com/in/anas-anas-?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "mohammedanass2005@gmail.com",
    phone: "+91 8056577380"
  },
  
  projects: [
    {
      id: "speech-to-text",
      title: "Speech-to-Text Transcriber",
      category: "Artificial Intelligence & NLP",
      tagline: "Converts speech into clean text summaries using Python and Flask.",
      bannerImage: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop",
      problem: "Transcribing long audio files or speech records manually takes a lot of time.",
      solution: "Created a speech transcriber utilizing Whisper AI architectures running over a Flask backend to output summaries instantly.",
      architecture: "Speech Audio -> Whisper Model -> Flask API -> Text Output.",
      techStack: ["Python", "Flask", "Whisper API", "PyTorch"],
      challenges: "Ensuring low latency when processing long speech audio chunks.",
      lessons: "Optimized model configuration to cut audio analysis time by half.",
      futureScope: "Incorporate multi-speaker diarization for team conversations.",
      github: "https://github.com/anassan05/speech-to-text",
      demo: "#"
    },
    {
      id: "ai-assistant",
      title: "Document Search Assistant",
      category: "Artificial Intelligence & NLP",
      tagline: "An AI search helper that reads your documents and answers questions about them.",
      bannerImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop",
      problem: "Finding specific answers in long user manuals or PDF guides takes a lot of time.",
      solution: "Created an assistant that indexes your documents and answers queries directly using relevant paragraphs.",
      architecture: "Document PDF -> Text Chunks -> Database Index -> AI Search -> Direct Answer.",
      techStack: ["Python", "LangChain", "Pinecone Vector DB", "OpenAI"],
      challenges: "Ensuring the AI does not make up facts and only answers using the provided files.",
      lessons: "Implemented strict validation checks to verify document sources before replying.",
      futureScope: "Allow the AI to export summaries directly into custom PDF reports.",
      github: "https://github.com/anassan05/ai-assistant",
      demo: "#"
    },
    {
      id: "grade-prediction",
      title: "Student Success Predictor",
      category: "Machine Learning & Analytics",
      tagline: "Uses historical data to forecast student success rates and help coordinators.",
      bannerImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      problem: "Academic advisers cannot easily identify which students need extra study help early in the term.",
      solution: "Created a predictive model analyzing grades and attendance to flag students who might need academic support.",
      architecture: "Student Records Dataset -> Clean Features -> ML Model -> Predicted Outcome.",
      techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib"],
      challenges: "Handling small datasets where very few students failed historical classes.",
      lessons: "Used special statistical sampling to balance data features, improving prediction accuracy.",
      futureScope: "Analyze year-over-year trends to help schools design better class schedules.",
      github: "https://github.com/anassan05/grade-prediction",
      demo: "#"
    }
  ],

  journey: [
    { title: "Started CS Career", desc: "Entered college and began B.Tech studies in Artificial Intelligence & Data Science at Nandha Engineering College.", tag: "2023" },
    { title: "Explored AI & ML", desc: "Discovered Data Science; trained first regression models and custom classification algorithms.", tag: "2024" },
    { title: "NLP & AI Pipelines", desc: "Specialized in building context-aware vector systems, robust data parsing, and speech transcribing pipelines.", tag: "2025" },
    { title: "Future Milestones", desc: "Expected graduation (Sep 2027) and research on edge-AI model deployments.", tag: "2026+" }
  ],

  skills: [
    {
      category: "Artificial Intelligence",
      items: ["Natural Language Processing (NLP)", "Large Language Models (LLMs)", "Retrieval-Augmented Generation (RAG)", "HuggingFace API", "LangChain"]
    },
    {
      category: "Machine Learning",
      items: ["Supervised Learning", "Unsupervised Learning", "Scikit-Learn", "Pandas & NumPy", "Feature Engineering", "Model Optimization"]
    },
    {
      category: "Data Science & Analytics",
      items: ["Tableau", "Power BI", "SQL Queries", "Data Modeling", "Matplotlib & Seaborn"]
    },
    {
      category: "Developer Tools",
      items: ["Git & GitHub", "Docker", "VS Code", "Postman", "Figma Prototyping"]
    }
  ],

  experience: [
    {
      company: "AST Technologies",
      role: "UI/UX Designer, Team Leader",
      duration: "Salem, Tamil Nadu &middot; 2024 - Present",
      bullets: [
        "Led product interface design workflows and coordinated developer collaboration setups.",
        "Facilitated seamless handovers of interface specs and styling guidelines.",
        "Helped design interactive diagnostic panels and data analytics dashboards."
      ]
    }
  ],

  github: {
    username: "anassan05",
    stats: {
      stars: 12,
      followers: 4,
      repos: 8,
      yearsCoding: 3,
      currentActivity: "Refactoring NLP RAG agent indexes for optimized semantic retrieval",
      contributionsCount: "320 commits this year"
    },
    pinnedRepos: [
      { name: "speech-to-text-whisper", desc: "Real-time speech recognition system with instant summarization models.", language: "Python", stars: 15 },
      { name: "ai-knowledge-agent", desc: "Pinecone + LangChain custom document context retriever.", language: "Python", stars: 8 },
      { name: "student-trend-analytics", desc: "Scikit-Learn models forecasting grade boundaries.", language: "Python", stars: 4 }
    ],
    recentCommits: [
      { msg: "feat: optimized embedding chunk size for knowledge index", date: "2 hours ago" },
      { msg: "fix: websocket stream handling in Whisper pipeline", date: "Yesterday" },
      { msg: "docs: updated model execution instructions in README.md", date: "3 days ago" },
      { msg: "refactor: cleaned up redundant training data files", date: "5 days ago" }
    ]
  },

  chatbot: {
    systemPrompt: "You are Anas's AI assistant. Speak in a friendly, professional, and helpful manner. Keep responses concise. Highlight Anas's expertise in Machine Learning, NLP, Data Science, and predictive modeling.",
    quickPrompts: [
      "Tell me about yourself.",
      "Show AI & NLP projects.",
      "Show ML modeling projects.",
      "What technologies do you know?",
      "Why should we hire you?",
      "What are your future goals?"
    ],
    responses: {
      "tell me about yourself.": "I am Mohammed Anas R, an AI/ML student at Nandha Engineering College. I focus on developing NLP pipelines, RAG context systems, and statistical models to solve operational challenges.",
      "show ai & nlp projects.": "My key AI accomplishments include:\n1. **Speech-to-Text Transcriber**: A Whisper + LLM summary pipeline with 45% lower latency.\n2. **Document Search Assistant**: A Pinecone + LangChain indexer reading context documents for accurate answers.",
      "show ml modeling projects.": "My key ML achievements include:\n1. **Student Success Predictor**: An ML engine running Scikit-Learn models to forecast success rates based on attendance and transcripts.",
      "what technologies do you know?": "My tech stack is grouped into:\n- **AI & NLP**: LangChain, HuggingFace, OpenAI, Whisper.\n- **Data Science & ML**: Scikit-Learn, Pandas, NumPy, SQL, Power BI, Matplotlib.\n- **Developer Tools**: Git, GitHub, VS Code, Postman, Figma.",
      "why should we hire you?": "I combine solid analytical knowledge in ML and data structures with practical hands-on experience building robust Python pipelines. I focus on model performance, dataset tuning, and operational efficiency.",
      "what are your future goals?": "In 2026, I aim to master cloud-based ML model deployment and training pipelines. By 2028, I hope to deploy edge-AI SaaS services targeting document automation."
    },
    defaultFallback: "I am trained with Anas's AI/ML experience profile. Ask me about his projects, skills (in PyTorch, Scikit-Learn, Pandas), or his academic milestones!"
  },

  lab: {
    status: "Experimental Sandbox active. Security clearance level 4 required.",
    items: [
      {
        id: "lab-1",
        title: "Project Nexus: Decentralized Vector Cache",
        category: "Research Concept",
        status: "In Development",
        desc: "Building a lightweight vector matching cache structure to run similarity comparisons directly on local compute caches.",
        tech: ["Python", "HNSW", "Vector Indexing"]
      },
      {
        id: "lab-4",
        title: "SaaS: Auto-Report Analytics for Academic Deans",
        category: "SaaS Blueprint",
        status: "Bootstrap Draft",
        desc: "Drafting a template parser, correlation matrix generator, and billing pipeline architecture for automating dean transcripts analysis reports.",
        tech: ["Python", "SQL", "Docker", "Pandas"]
      }
    ]
  }
};
