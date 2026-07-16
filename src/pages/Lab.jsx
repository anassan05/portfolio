import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, ArrowLeft, Cpu, Atom, Rocket, Network } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  "lab-1": Network,
  "lab-2": Cpu,
  "lab-3": Atom,
  "lab-4": Rocket
};

export default function Lab() {
  const { navigateTo, setCursorType } = useApp();
  const { lab } = portfolioData;
  const [typedCommand, setTypedCommand] = useState('');
  const [terminalLogs, setTerminalLogs] = useState([
    "Initializing sandbox...",
    "Loading experimental projects...",
    "Welcome to the Lab. Type 'help' or 'exit' to navigate."
  ]);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = typedCommand.trim().toLowerCase();
    if (!cmd) return;

    let response = '';
    if (cmd === 'exit') {
      navigateTo('home');
      return;
    } else if (cmd === 'help') {
      response = "Available commands: 'help', 'clear', 'status', 'list', 'exit'.";
    } else if (cmd === 'clear') {
      setTerminalLogs([]);
      setTypedCommand('');
      return;
    } else if (cmd === 'status') {
      response = "All systems operational. 4 projects loaded.";
    } else if (cmd === 'list') {
      response = lab.items.map(item => `- ${item.title} (${item.status})`).join('\n');
    } else {
      response = `Command not recognized: '${cmd}'. Type 'help' for available commands.`;
    }

    setTerminalLogs((prev) => [...prev, `$ ${typedCommand}`, response]);
    setTypedCommand('');
  };

  return (
    <div className="min-h-screen bg-dark-bg text-left pt-28 pb-20 px-6 relative overflow-hidden select-none">
      
      {/* Grid overlay background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Ambient background blobs */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/[0.03] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        
        {/* Lab Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-border pb-8">
          <div>
            <span className="font-mono text-xs text-secondary uppercase tracking-widest font-semibold flex items-center mb-2">
              <Shield className="w-4 h-4 mr-1.5 text-secondary" />
              Experimental Sandbox
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Experimental Lab
            </h1>
            <p className="text-sm text-secondary-text mt-1 max-w-xl">
              Draft research, prototype architectures, and experimental concepts under active development.
            </p>
          </div>
          
          <button
            onClick={() => navigateTo('home')}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-white bg-card-bg border border-border px-5 py-2.5 rounded-xl hover:border-primary/50 transition-all cursor-none w-fit"
          >
            <ArrowLeft className="w-4 h-4 mr-2 text-primary" />
            Back Home
          </button>
        </div>

        {/* Terminal widget */}
        <div className="glass-panel rounded-2xl border border-border p-5 font-mono text-xs sm:text-sm text-secondary-text shadow-2xl">
          <div className="flex items-center space-x-2 border-b border-border pb-3 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
            <span className="text-[10px] text-muted-text/80 pl-2">lab-terminal</span>
          </div>
          
          {/* Logs */}
          <div className="h-44 overflow-y-auto space-y-2 mb-4 scrollbar-none text-primary/80">
            {terminalLogs.map((log, idx) => (
              <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                {log}
              </div>
            ))}
          </div>

          {/* Command input */}
          <form onSubmit={handleCommandSubmit} className="flex items-center space-x-2 bg-dark-bg border border-border rounded-xl px-3 py-2">
            <span className="text-primary font-bold">$</span>
            <input
              type="text"
              value={typedCommand}
              onChange={(e) => setTypedCommand(e.target.value)}
              onMouseEnter={() => setCursorType('pointer')}
              onMouseLeave={() => setCursorType('default')}
              placeholder="Try 'list', 'status', or 'exit'..."
              className="flex-grow bg-transparent focus:outline-none text-white placeholder-muted-text/30 cursor-none"
            />
          </form>
        </div>

        {/* Lab Items grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {lab.items.map((item, idx) => {
            const Icon = iconMap[item.id] || Cpu;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between text-left border border-border hover:border-primary/30 cursor-none group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-mono font-semibold tracking-wider text-primary bg-primary/5 border border-primary/20 px-2.5 py-1 rounded-md uppercase">
                      {item.category}
                    </span>
                    <span className="text-[9px] font-mono text-yellow-400 bg-yellow-950/20 border border-yellow-500/20 px-2.5 py-0.5 rounded-full">
                      {item.status}
                    </span>
                  </div>

                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-secondary-text mt-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-border flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono text-muted-text bg-dark-bg border border-border px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
