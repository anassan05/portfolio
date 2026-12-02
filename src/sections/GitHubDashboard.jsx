import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Star, GitFork, BookOpen, Terminal, Sparkles, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon as Github } from '../components/BrandIcons';

const repoKey = (repo) => (repo.url || repo.name || '').toLowerCase();

export default function GitHubDashboard() {
  const { setCursorType } = useApp();
  const { github } = portfolioData;
  const sectionRef = useRef(null);
  const [liveStats, setLiveStats] = useState(github.stats);
  const [liveRepos, setLiveRepos] = useState(github.pinnedRepos);
  const [liveCommits, setLiveCommits] = useState(github.recentCommits);
  const [activityDates, setActivityDates] = useState([]);
  const [isLive, setIsLive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const formatRelativeDate = (dateString) => {
    const diffMs = Date.now() - new Date(dateString).getTime();
    const diffHours = Math.max(1, Math.floor(diffMs / (1000 * 60 * 60)));
    if (diffHours < 24) return `${diffHours} hours ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 30) return `${diffDays} days ago`;
    return new Date(dateString).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  const normalizeRepo = useCallback((repo) => ({
    name: repo.name,
    desc: repo.description || 'GitHub repository',
    language: repo.language || 'Code',
    stars: repo.stargazers_count ?? repo.stars ?? 0,
    forks: repo.forks_count ?? 0,
    url: repo.html_url || repo.url
  }), []);

  const mergeWithPinnedRepos = useCallback((repos) => {
    const normalizedRepos = repos.map(normalizeRepo);
    const liveByName = new Map(normalizedRepos.map((repo) => [repo.name.toLowerCase(), repo]));
    const liveByUrl = new Map(normalizedRepos.map((repo) => [repoKey(repo), repo]));

    const pinnedFirst = github.pinnedRepos.map((pinnedRepo) => {
      const liveMatch = liveByUrl.get(repoKey(pinnedRepo)) || liveByName.get(pinnedRepo.name.toLowerCase());
      return {
        ...pinnedRepo,
        ...liveMatch,
        desc: liveMatch?.desc && liveMatch.desc !== 'GitHub repository' ? liveMatch.desc : pinnedRepo.desc,
        url: pinnedRepo.url || liveMatch?.url
      };
    });

    const pinnedKeys = new Set(pinnedFirst.flatMap((repo) => [repo.name.toLowerCase(), repoKey(repo)]));
    const remainingRepos = normalizedRepos.filter((repo) => !pinnedKeys.has(repo.name.toLowerCase()) && !pinnedKeys.has(repoKey(repo)));

    return [...pinnedFirst, ...remainingRepos].slice(0, 4);
  }, [github.pinnedRepos, normalizeRepo]);

  // Fetch public GitHub data with portfolioData as the offline/rate-limit fallback.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const fetchGitHubData = async () => {
      if (!github.username) return;
      setIsLoading(true);
      setIsLive(false);
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${github.username}`),
          fetch(`https://api.github.com/users/${github.username}/repos?per_page=100&sort=updated&type=owner`),
          fetch(`https://api.github.com/users/${github.username}/events/public?per_page=100`)
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();
        const eventsData = eventsRes.ok ? await eventsRes.json() : [];
        const totalStars = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);
        const totalForks = reposData.reduce((acc, repo) => acc + repo.forks_count, 0);
        const pushEvents = eventsData.filter((event) => event.type === 'PushEvent');
        const recentCommits = pushEvents
          .flatMap((event) =>
            (event.payload?.commits || []).map((commit) => ({
              msg: commit.message.split('\n')[0],
              date: formatRelativeDate(event.created_at),
              repo: event.repo?.name,
              url: `https://github.com/${event.repo?.name}/commit/${commit.sha}`
            }))
          )
          .slice(0, 5);

        setLiveStats({
          stars: totalStars,
          followers: userData.followers,
          repos: userData.public_repos,
          yearsCoding: github.stats.yearsCoding,
          currentActivity: reposData[0]
            ? `Recently updated ${reposData[0].name}`
            : github.stats.currentActivity,
          contributionsCount: `${pushEvents.length} public push events recently`,
          forks: totalForks
        });
        setLiveRepos(mergeWithPinnedRepos(reposData));
        setLiveCommits(recentCommits.length ? recentCommits : github.recentCommits);
        setActivityDates(eventsData.length ? eventsData.map((event) => event.created_at) : reposData.map((repo) => repo.updated_at).filter(Boolean));
        setIsLive(true);
      } catch (err) {
        console.warn("GitHub API rate limited or offline. Using cached data.", err);
      } finally {
        setIsLoading(false);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      fetchGitHubData();
    }, { rootMargin: '200px' });

    observer.observe(section);
    return () => observer.disconnect();
  }, [github, mergeWithPinnedRepos]);

  const heatmapGrid = useMemo(() => {
    const columns = 24;
    const rows = 7;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const counts = new Map();

    activityDates.forEach((dateString) => {
      const key = new Date(dateString).toISOString().slice(0, 10);
      counts.set(key, (counts.get(key) || 0) + 1);
    });

    return Array.from({ length: rows }, (_, rowIdx) =>
      Array.from({ length: columns }, (_, colIdx) => {
        const dayOffset = (columns - 1 - colIdx) * rows + (rows - 1 - rowIdx);
        const day = new Date(today);
        day.setDate(today.getDate() - dayOffset);
        const count = counts.get(day.toISOString().slice(0, 10)) || 0;
        if (count >= 4) return 3;
        if (count >= 2) return 2;
        if (count >= 1) return 1;
        return 0;
      })
    );
  }, [activityDates]);

  const getHeatmapColor = (level) => {
    switch (level) {
      case 3: return 'bg-primary'; // High
      case 2: return 'bg-primary/60'; // Mid
      case 1: return 'bg-primary/25'; // Low
      default: return 'bg-card-bg border border-border'; // None
    }
  };

  return (
    <section id="github" ref={sectionRef} className="py-24 px-6 relative border-t border-border bg-dark-bg overflow-hidden">
      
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
                  {isLoading ? 'Syncing GitHub...' : liveStats.contributionsCount}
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
                <a
                  key={repo.name}
                  href={repo.url || `https://github.com/${github.username}/${repo.name}`}
                  target="_blank"
                  rel="noreferrer"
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
                      <span className="text-[10px] font-mono text-muted-text flex items-center">
                        {repo.language}
                        <ExternalLink className="w-3 h-3 ml-1 text-primary/70" />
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
                      {repo.forks ?? 0} forks
                    </span>
                  </div>
                </a>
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
                <span className="text-[10px] font-mono text-muted-text block mb-1">Status</span>
                <span className="text-xl font-display font-bold text-white">{isLive ? 'Live' : 'Cached'}</span>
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
                {liveCommits.length > 0 ? liveCommits.map((commit, idx) => (
                  <a
                    key={`${commit.msg}-${idx}`}
                    href={commit.url || `https://github.com/${github.username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start space-x-3 text-xs group"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/70 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-secondary-text group-hover:text-white transition-colors leading-relaxed font-mono">
                        {commit.msg}
                      </p>
                      <span className="text-[9px] text-muted-text/80 mt-0.5 block">
                        {commit.repo ? `${commit.repo} · ${commit.date}` : commit.date}
                      </span>
                    </div>
                  </a>
                )) : (
                  <p className="text-xs text-secondary-text leading-relaxed">
                    No public recent commits found from GitHub events.
                  </p>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
