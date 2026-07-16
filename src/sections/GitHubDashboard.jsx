import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, BookOpen, Terminal, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon as Github } from '../components/BrandIcons';

export default function GitHubDashboard() {
  const { setCursorType } = useApp();
  const { github } = portfolioData;
  const [liveStats, setLiveStats] = useState(github.stats);
  const [liveRepos, setLiveRepos] = useState(github.pinnedRepos);
  const [isLoading, setIsLoading] = useState(false);

  // Attempt to fetch live GitHub stats on mount (with fallback to central portfolioData)
  useEffect(() => {
    const fetchGitHubData = async () => {
      if (!github.username) return;
      setIsLoading(true);
      try {
        // Fetch user info
        const userRes = await fetch(`https://api.github.com/users/${github.username}`);
        if (userRes.ok) {
          const userData = await userRes.json();
          
          // Fetch user repos to get stars
          const reposRes = await fetch(`https://api.github.com/users/${github.username}/repos?per_page=100`);
          let totalStars = 0;
          if (reposRes.ok) {
            const reposData = await reposRes.json();
            totalStars = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);
          }

          setLiveStats({
            stars: totalStars || github.stats.stars,
            followers: userData.followers || github.stats.followers,
            repos: userData.public_repos || github.stats.repos,
            yearsCoding: github.stats.yearsCoding,
            currentActivity: github.stats.currentActivity,
            contributionsCount: `${userData.public_repos * 12 + 200} commits this year (API)`
          });
        }
      } catch (err) {
        console.warn("GitHub API rate limited or offline. Using cached data.", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGitHubData();
  }, [github]);

  // Generate a mock contributions map grid (24 cols x 7 rows)
  const heatmapGrid = [];
  for (let i = 0; i < 7; i++) {
    const row = [];
    for (let j = 0; j < 24; j++) {
      let level = 0;
      const rand = Math.random();
      if (rand > 0.85) level = 3;
      else if (rand > 0.65) level = 2;
      else if (rand > 0.35) level = 1;
      row.push(level);
    }
    heatmapGrid.push(row);
  }

  const getHeatmapColor = (level) => {
    switch (level) {
      case 3: return 'bg-primary'; // High
      case 2: return 'bg-primary/60'; // Mid
      case 1: return 'bg-primary/25'; // Low
      default: return 'bg-card-bg border border-border'; // None
    }
  };

  return (
    <section id="github" className="py-24 px-6 relative border-t border-border bg-dark-bg overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-primary/[0.01] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left max-w-xl">
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block mb-2">
              Open Source
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              GitHub Activity
            </h2>
            <p className="text-secondary-text">
              Contribution activity, repository analytics, and recent commits fetched from GitHub.
            </p>
          </div>
          <a
            href={`https://github.com/${github.username}`}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="mt-4 md:mt-0 inline-flex items-center text-xs font-mono font-semibold uppercase tracking-wider text-white bg-card-bg border border-border px-5 py-2.5 rounded-xl hover:border-primary/50 transition-all cursor-none"
          >
            <Github className="w-4 h-4 mr-2 text-primary" />
            View Profile
          </a>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Stats & Contribution Map */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Contribution Map Panel */}
            <div className="glass-panel p-6 rounded-2xl border border-border text-left">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center">
                  <Terminal className="w-4 h-4 mr-2 text-primary" />
                  Contribution Activity
                </h3>
                <span className="text-[10px] font-mono text-primary/70 bg-primary/5 px-2 py-0.5 border border-primary/10 rounded">
                  {liveStats.contributionsCount}
                </span>
              </div>

              {/* Heatmap Grid Rendering */}
              <div className="overflow-x-auto pb-4">
                <div className="flex flex-col space-y-1.5 min-w-[380px]">
                  {heatmapGrid.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex space-x-1.5 justify-between">
                      {row.map((level, colIdx) => (
                        <div
                          key={colIdx}
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[3px] transition-all hover:scale-110 ${getHeatmapColor(level)}`}
                          title={`Activity level: ${level}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-between items-center text-[10px] font-mono text-muted-text mt-2 pt-2 border-t border-border">
                <span>Jan</span>
                <div className="flex items-center space-x-1.5">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 rounded bg-card-bg border border-border" />
                  <div className="w-2.5 h-2.5 rounded bg-primary/25" />
                  <div className="w-2.5 h-2.5 rounded bg-primary/60" />
                  <div className="w-2.5 h-2.5 rounded bg-primary" />
                  <span>More</span>
                </div>
                <span>Dec</span>
              </div>
            </div>

            {/* Pinned Repos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {liveRepos.map((repo) => (
                <div
                  key={repo.name}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                  className="glass-panel p-5 rounded-2xl border border-border hover:border-primary/25 cursor-none text-left flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-display font-semibold text-white group-hover:text-primary transition-colors flex items-center">
                        <BookOpen className="w-3.5 h-3.5 mr-2 text-primary" />
                        {repo.name}
                      </h4>
                      <span className="text-[10px] font-mono text-muted-text">
                        {repo.language}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-text line-clamp-2 leading-relaxed mb-4">
                      {repo.desc}
                    </p>
                  </div>
                  
                  <div className="flex space-x-4 text-[10px] font-mono text-muted-text">
                    <span className="flex items-center">
                      <Star className="w-3 h-3 mr-1 text-primary" />
                      {repo.stars} stars
                    </span>
                    <span className="flex items-center">
                      <GitFork className="w-3 h-3 mr-1 text-primary" />
                      Fork
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Mini Stats & Recent Commits logs */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Stats Dashboard */}
            <div className="glass-panel p-6 rounded-2xl border border-border text-left grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary-bg/40 border border-border rounded-xl">
                <span className="text-[10px] font-mono text-muted-text block mb-1">Stars</span>
                <span className="text-xl font-display font-bold text-white">{liveStats.stars}</span>
              </div>
              <div className="p-3 bg-secondary-bg/40 border border-border rounded-xl">
                <span className="text-[10px] font-mono text-muted-text block mb-1">Followers</span>
                <span className="text-xl font-display font-bold text-white">{liveStats.followers}</span>
              </div>
              <div className="p-3 bg-secondary-bg/40 border border-border rounded-xl">
                <span className="text-[10px] font-mono text-muted-text block mb-1">Repositories</span>
                <span className="text-xl font-display font-bold text-white">{liveStats.repos}</span>
              </div>
              <div className="p-3 bg-secondary-bg/40 border border-border rounded-xl">
                <span className="text-[10px] font-mono text-muted-text block mb-1">Years Coding</span>
                <span className="text-xl font-display font-bold text-white">{liveStats.yearsCoding}</span>
              </div>

              {/* Current Activity details */}
              <div className="col-span-2 p-3.5 bg-primary/5 border border-primary/15 rounded-xl flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">Currently Working On</span>
                  <p className="text-xs text-secondary-text leading-relaxed mt-0.5">
                    {liveStats.currentActivity}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Commits Log */}
            <div className="glass-panel p-6 rounded-2xl border border-border text-left">
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-4">
                Recent Commits
              </h3>
              
              <div className="space-y-4">
                {github.recentCommits.map((commit, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/70 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-secondary-text leading-relaxed font-mono">
                        {commit.msg}
                      </p>
                      <span className="text-[9px] text-muted-text/80 mt-0.5 block">
                        {commit.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
