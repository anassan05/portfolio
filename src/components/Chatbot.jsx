import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

const normalizeQuery = (text) => text.toLowerCase().replace(/[^a-z0-9+#\s]/g, ' ').replace(/\s+/g, ' ').trim();

const includesAny = (query, keywords) => keywords.some((keyword) => query.includes(keyword));

const formatList = (items) => items.join(', ');

export default function Chatbot() {
  const { setCursorType } = useApp();
  const { chatbot, profile, projects, skills, experience, journey, github } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hi! I'm Anas's AI assistant. Ask me about his projects, skills, experience, or goals.", date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const findProjectsByTech = (query) => {
    const skillAliases = [
      { label: 'Python', keywords: ['python'], terms: ['Python'] },
      { label: 'Java', keywords: ['java'], terms: ['Java'] },
      { label: 'Flask', keywords: ['flask'], terms: ['Flask'] },
      { label: 'OpenCV', keywords: ['opencv', 'computer vision', 'vision'], terms: ['OpenCV', 'Computer Vision'] },
      { label: 'AI', keywords: ['ai', 'artificial intelligence'], terms: ['AI', 'AI Assistance'] },
      { label: 'IoT', keywords: ['iot'], terms: ['IoT'] },
      { label: 'UI/UX', keywords: ['ui ux', 'ui/ux', 'figma', 'design'], terms: ['UI/UX', 'Figma', 'Web App Design'] },
      { label: 'Web Development', keywords: ['web', 'portal', 'website'], terms: ['Web Development', 'Automation'] }
    ];

    const matchedSkill = skillAliases.find((skill) => includesAny(query, skill.keywords));
    if (!matchedSkill) return null;

    const relatedProjects = projects.filter((project) =>
      project.techStack.some((tech) => matchedSkill.terms.some((term) => tech.toLowerCase().includes(term.toLowerCase())))
    );

    const skillNames = skills.flatMap((group) => group.items).map((item) => item.toLowerCase());
    const knowsSkill = matchedSkill.terms.some((term) => skillNames.some((skill) => skill.includes(term.toLowerCase())))
      || relatedProjects.length > 0;

    if (!knowsSkill) return null;

    const projectLine = relatedProjects.length
      ? `Related projects: ${relatedProjects.map((project) => project.title).join(', ')}.`
      : 'It is part of his resume-backed skill set.';

    return `Yes, Anas knows ${matchedSkill.label}. ${projectLine}`;
  };

  const getBotReply = (text) => {
    const normalizedQuery = normalizeQuery(text);
    const exactReply = chatbot.responses[normalizedQuery] || chatbot.responses[`${normalizedQuery}.`];
    if (exactReply) return exactReply;

    const matchedKey = Object.keys(chatbot.responses).find((key) => {
      const normalizedKey = normalizeQuery(key);
      return normalizedQuery.includes(normalizedKey) || normalizedKey.includes(normalizedQuery);
    });
    if (matchedKey) return chatbot.responses[matchedKey];

    const skillReply = findProjectsByTech(normalizedQuery);
    if (skillReply) return skillReply;

    if (includesAny(normalizedQuery, ['skill', 'technology', 'technologies', 'tech stack', 'know', 'known'])) {
      return `Anas knows ${formatList(skills.flatMap((group) => group.items))}. You can ask about any skill and I will connect it with his related projects.`;
    }

    if (includesAny(normalizedQuery, ['project', 'portfolio', 'work', 'built', 'repo', 'github'])) {
      return `Anas has worked on ${projects.map((project) => project.title).join(', ')}. His highlighted repositories are ${github.pinnedRepos.slice(0, 3).map((repo) => repo.name).join(', ')}.`;
    }

    if (includesAny(normalizedQuery, ['education', 'college', 'degree', 'study', 'studying', 'student'])) {
      return `${profile.name} is a B.Tech Artificial Intelligence and Data Science student at Nandha Engineering College. Timeline: ${journey.map((item) => `${item.title} (${item.tag})`).join(', ')}.`;
    }

    if (includesAny(normalizedQuery, ['experience', 'internship', 'job', 'company', 'worked', 'leadership'])) {
      return `Anas has experience as ${experience.map((item) => `${item.role} at ${item.company}`).join(' and ')}.`;
    }

    if (includesAny(normalizedQuery, ['contact', 'email', 'phone', 'linkedin', 'resume', 'cv'])) {
      return `You can contact Anas at ${profile.email} or ${profile.phone}. His resume is available from the Resume button, and his LinkedIn is ${profile.linkedinUrl}.`;
    }

    if (includesAny(normalizedQuery, ['name', 'who are you', 'about anas', 'about yourself'])) {
      return chatbot.responses['tell me about yourself.'];
    }

    return chatbot.defaultFallback;
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { sender: 'user', text, date: timestamp }]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking + typing
    setTimeout(() => {
      const replyText = getBotReply(text);

      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: 'bot', text: replyText, date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 1000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999]">
      
      {/* Floating pulsing button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center shadow-lg shadow-primary/20 hover:shadow-primary/45 border border-primary/30 transition-all duration-300 relative cursor-none"
          >
            <Bot className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-[340px] sm:w-[380px] h-[500px] rounded-2xl glass-panel border border-primary/25 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-primary/10 border-b border-primary/15 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-display font-bold text-white">
                    Anas AI Assistant
                  </h4>
                  <span className="text-[9px] font-mono text-emerald-400 flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
                    Online
                  </span>
                </div>
              </div>
              
              <button
                onClick={() => setIsOpen(false)}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="p-1.5 rounded-full hover:bg-white/10 text-muted-text hover:text-white transition-colors cursor-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col max-w-[85%] text-left ${
                    msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white font-medium rounded-tr-none'
                        : 'bg-card-bg border border-border text-secondary-text rounded-tl-none'
                    }`}
                  >
                    {/* Preserve line breaks for clean formatting */}
                    {msg.text.split('\n').map((line, lIdx) => (
                      <span key={lIdx}>
                        {line}
                        {lIdx < msg.text.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                  <span className="text-[8px] font-mono text-muted-text/60 mt-1 pl-1">
                    {msg.date}
                  </span>
                </div>
              ))}

              {/* Bot typing bubble */}
              {isTyping && (
                <div className="mr-auto items-start max-w-[85%] flex flex-col">
                  <div className="p-3 bg-card-bg border border-border rounded-2xl rounded-tl-none flex space-x-1 items-center h-8">
                    <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce [animation-delay:0.1s]" />
                    <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              
              <div ref={scrollRef} />
            </div>

            {/* Suggested quick prompt pills */}
            <div className="px-4 py-2 flex overflow-x-auto gap-2 bg-secondary-bg/40 border-t border-border scrollbar-thin select-none">
              {chatbot.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSendMessage(prompt)}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                  className="text-[10px] font-mono text-primary bg-card-bg border border-border rounded-full px-3 py-1 whitespace-nowrap hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex-shrink-0 cursor-none"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Chat Input form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 bg-card-bg border-t border-border flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={() => setCursorType('default')}
                placeholder="Ask me anything..."
                className="flex-grow bg-dark-bg border border-border rounded-xl px-3 py-2 text-xs text-white placeholder-muted-text/50 focus:outline-none focus:border-primary/45 transition-colors cursor-none font-mono"
              />
              
              <button
                type="submit"
                disabled={!inputValue.trim()}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all disabled:opacity-40 disabled:hover:bg-primary/10 disabled:hover:text-primary cursor-none flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
