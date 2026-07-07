import { useState, useEffect, useRef } from 'react';

export default function Index() {
  const [isPremium, setIsPremium] = useState(false);
  const [userPoints, setUserPoints] = useState(1240);
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [userPredictions, setUserPredictions] = useState<Record<string, { home: number | null; away: number | null }>>({});
  const [currentLeague, setCurrentLeague] = useState('all');
  const [currentTier, setCurrentTier] = useState('all');
  const [currentLeaderboard, setCurrentLeaderboard] = useState('weekly');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsChartRef = useRef<HTMLCanvasElement>(null);

  const teamColors: Record<string, string[]> = {
    'Arsenal': ['#EF0107', '#FFFFFF'], 'Chelsea': ['#034694', '#FFFFFF'], 'Man City': ['#6CABDD', '#1C2C5B'],
    'Liverpool': ['#C8102E', '#FFFFFF'], 'Man United': ['#DA291C', '#FBE122'], 'Tottenham': ['#132257', '#FFFFFF'],
    'Newcastle': ['#241F20', '#FFFFFF'], 'Barcelona': ['#A50044', '#004D98'], 'Real Madrid': ['#FEBE10', '#00529F'],
  };

  const upcomingMatches = [
    { id: 'u1', home: 'Liverpool', away: 'Man City', date: 'Sat 14 Dec', time: '17:30', league: 'Premier League', homeWin: 35, draw: 25, awayWin: 40, tier: 'premium' as const },
    { id: 'u2', home: 'Tottenham', away: 'Newcastle', date: 'Sat 14 Dec', time: '15:00', league: 'Premier League', homeWin: 40, draw: 28, awayWin: 32, tier: 'free' as const },
    { id: 'u3', home: 'Real Madrid', away: 'Barcelona', date: 'Sun 15 Dec', time: '21:00', league: 'La Liga', homeWin: 38, draw: 26, awayWin: 36, tier: 'premium' as const },
    { id: 'u4', home: 'Juventus', away: 'Inter', date: 'Sun 15 Dec', time: '20:45', league: 'Serie A', homeWin: 30, draw: 35, awayWin: 35, tier: 'premium' as const },
    { id: 'u5', home: 'Aston Villa', away: 'Brighton', date: 'Sat 14 Dec', time: '15:00', league: 'Premier League', homeWin: 45, draw: 28, awayWin: 27, tier: 'free' as const },
  ];

  const liveMatches = [
    { id: 'l1', home: 'Arsenal', away: 'Chelsea', homeScore: 2, awayScore: 1, minute: 67, league: 'Premier League' },
    { id: 'l2', home: 'Barcelona', away: 'Atletico', homeScore: 1, awayScore: 1, minute: 45, league: 'La Liga' },
    { id: 'l3', home: 'Bayern', away: 'Dortmund', homeScore: 3, awayScore: 0, minute: 78, league: 'Bundesliga' },
  ];

  const pastResults = [
    { home: 'Man City', away: 'Arsenal', homeScore: 1, awayScore: 1, league: 'Premier League', userPred: { home: 2, away: 1 }, points: 5, tier: 'free' as const },
    { home: 'Liverpool', away: 'Real Madrid', homeScore: 2, awayScore: 0, league: 'Champions League', userPred: { home: 2, away: 0 }, points: 30, tier: 'premium' as const },
    { home: 'Barcelona', away: 'PSG', homeScore: 3, awayScore: 1, league: 'Champions League', userPred: { home: 2, away: 1 }, points: 15, tier: 'premium' as const },
    { home: 'Bayern', away: 'Inter', homeScore: 0, awayScore: 1, league: 'Champions League', userPred: { home: 2, away: 1 }, points: 5, tier: 'free' as const },
  ];

  const leaderboardData = {
    weekly: [
      { name: 'FootballGuru99', preds: 24, accuracy: 83, points: 480, streak: 7, tier: 'premium' as const },
      { name: 'GoalLinePro', preds: 22, accuracy: 77, points: 410, streak: 4, tier: 'premium' as const },
      { name: 'PitchReader', preds: 20, accuracy: 75, points: 370, streak: 5, tier: 'free' as const },
      { name: 'TacticalMind', preds: 24, accuracy: 71, points: 340, streak: 3, tier: 'premium' as const },
      { name: 'NetBuster', preds: 18, accuracy: 72, points: 310, streak: 6, tier: 'free' as const },
      { name: 'ScoreOracle', preds: 21, accuracy: 67, points: 290, streak: 2, tier: 'free' as const },
    ],
  };

  const getTeamCrest = (name: string) => {
    const colors = teamColors[name] || ['#333', '#FFF'];
    return (
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
        style={{ background: colors[0], color: colors[1], border: '2px solid rgba(255,255,255,0.1)' }}
      >
        {name.charAt(0)}
      </div>
    );
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.parentElement?.offsetWidth || 800;
      canvas.height = canvas.parentElement?.offsetHeight || 600;
    };
    
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.max(1, Math.random() * 2.5),
      opacity: Math.random() * 0.3 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.radius), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,230,118,${p.opacity})`;
        ctx.fill();
      });

      requestAnimationFrame(draw);
    };
    
    draw();
    return () => window.removeEventListener('resize', resize);
  }, []);

  const adjustScore = (matchId: string, side: 'home' | 'away', delta: number) => {
    const match = upcomingMatches.find(m => m.id === matchId);
    if (match?.tier === 'premium' && !isPremium) {
      setShowUpgradeModal(true);
      return;
    }

    setUserPredictions(prev => {
      const pred = prev[matchId] || { home: null, away: null };
      const current = pred[side] === null ? 0 : pred[side];
      const newVal = Math.max(0, Math.min(9, current + delta));
      
      return {
        ...prev,
        [matchId]: { ...pred, [side]: newVal }
      };
    });
  };

  const filteredMatches = upcomingMatches.filter(m => {
    if (currentLeague !== 'all' && m.league !== currentLeague) return false;
    if (currentTier !== 'all' && m.tier !== currentTier) return false;
    return true;
  });

  const freeCount = upcomingMatches.filter(m => m.tier === 'free').length;
  const premiumCount = upcomingMatches.filter(m => m.tier === 'premium').length;

  return (
    <div style={{ background: 'hsl(var(--bg))' }} className="text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl" style={{ background: 'rgba(7,13,10,0.85)', borderBottom: '1px solid hsl(var(--border))' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--accent))' }}>
              <i className="fas fa-futbol text-sm" style={{ color: 'hsl(var(--bg))' }}></i>
            </div>
            <span className="text-xl font-bold tracking-wide" style={{ fontFamily: "'Oswald', sans-serif" }}>
              MATCH<span style={{ color: 'hsl(var(--accent))' }}>MIND</span>
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#predictions" className="nav-link active text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Predictions</a>
            <a href="#live" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Live</a>
            <a href="#leaderboard" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Leaderboard</a>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold" style={{ background: 'rgba(0,230,118,0.1)', color: 'hsl(var(--accent))', border: '1px solid rgba(0,230,118,0.2)' }}>
              <i className="fas fa-coins text-xs"></i>
              <span>{userPoints}</span> pts
            </div>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,rgba(255,215,64,0.15),rgba(255,170,0,0.1))', color: 'hsl(var(--premium))', border: '1px solid rgba(255,215,64,0.25)', cursor: 'pointer' }}
            >
              <i className="fas fa-crown"></i>
              <span>{isPremium ? 'Premium Active' : 'Go Premium'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[92vh] flex items-center justify-center overflow-hidden" style={{ paddingTop: '64px' }}>
        <div className="hero-bg">
          <div className="field-pattern"></div>
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
        <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ pointerEvents: 'none' }}></canvas>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-semibold" style={{ background: 'rgba(0,230,118,0.08)', border: '1px solid rgba(0,230,118,0.2)', color: 'hsl(var(--accent))' }}>
            <span className="live-dot"></span>
            Matchday 12 — 6 fixtures today
          </div>
          
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-none mb-6" style={{ fontFamily: "'Oswald', sans-serif" }}>
            PREDICT<br/><span style={{ color: 'hsl(var(--accent))' }}>THE GAME</span>
          </h1>
          
          <p className="text-lg sm:text-xl max-w-xl mx-auto mb-6" style={{ color: 'hsl(var(--muted))', lineHeight: '1.7' }}>
            Test your football knowledge against thousands of fans. Score points for correct predictions, climb the leaderboard, and prove you know the beautiful game.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => document.getElementById('predictions')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full text-base font-bold transition-all hover:scale-105"
              style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--bg))', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em', border: 'none', cursor: 'pointer' }}
            >
              MAKE PREDICTIONS
            </button>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-8 py-4 rounded-full text-base font-bold transition-all hover:scale-105 flex items-center gap-2"
              style={{ background: 'linear-gradient(135deg,rgba(255,215,64,0.15),rgba(255,170,0,0.1))', color: 'hsl(var(--premium))', border: '1px solid rgba(255,215,64,0.25)', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em', cursor: 'pointer' }}
            >
              <i className="fas fa-crown"></i> GO PREMIUM
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-16 max-w-md mx-auto">
            <div>
              <div className="text-3xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--accent))' }}>14.8K</div>
              <div className="text-xs mt-1" style={{ color: 'hsl(var(--muted))' }}>Active Players</div>
            </div>
            <div>
              <div className="text-3xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--accent2))' }}>42.6K</div>
              <div className="text-xs mt-1" style={{ color: 'hsl(var(--muted))' }}>Predictions Today</div>
            </div>
            <div>
              <div className="text-3xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>64%</div>
              <div className="text-xs mt-1" style={{ color: 'hsl(var(--muted))' }}>Avg Accuracy</div>
            </div>
          </div>
        </div>
      </header>

      {/* Predictions Section */}
      <section id="predictions" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <i className="fas fa-wand-magic-sparkles" style={{ color: 'hsl(var(--accent))' }}></i>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>UPCOMING FIXTURES</h2>
            </div>
          </div>

          <div className="reveal flex items-center gap-3 mb-8">
            <button
              onClick={() => setCurrentTier('all')}
              className={`tab-btn ${currentTier === 'all' ? 'active' : ''}`}
            >
              All
            </button>
            <button
              onClick={() => setCurrentTier('free')}
              className={`tab-btn ${currentTier === 'free' ? 'active' : ''}`}
            >
              <i className="fas fa-unlock text-xs mr-1"></i> Free
            </button>
            <button
              onClick={() => setCurrentTier('premium')}
              className={`tab-btn ${currentTier === 'premium' ? 'active' : ''}`}
            >
              <i className="fas fa-crown text-xs mr-1" style={{ color: 'hsl(var(--premium))' }}></i> Premium
            </button>
            <div className="ml-auto text-xs" style={{ color: 'hsl(var(--muted))' }}>
              <span>{freeCount}</span> free · <span>{premiumCount}</span> premium matches
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredMatches.map(m => {
              const pred = userPredictions[m.id] || { home: null, away: null };
              const isPremiumMatch = m.tier === 'premium';
              const locked = isPremiumMatch && !isPremium;

              return (
                <div
                  key={m.id}
                  className="match-card reveal rounded-2xl p-5 relative overflow-hidden"
                  style={{
                    background: 'hsl(var(--card))',
                    border: `1px solid ${
                      pred.home !== null && pred.away !== null
                        ? isPremiumMatch ? 'rgba(255,215,64,0.3)' : 'rgba(0,230,118,0.3)'
                        : isPremiumMatch ? 'rgba(255,215,64,0.25)' : 'hsl(var(--border))'
                    }`
                  }}
                >
                  {/* Tier badges */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold px-2 py-1 rounded-md" style={{ background: 'rgba(0,230,118,0.08)', color: 'hsl(var(--accent))' }}>
                        {m.league}
                      </span>
                      {isPremiumMatch ? <span className="premium-badge"><i className="fas fa-crown" style={{ fontSize: '8px' }}></i> Premium</span> : <span className="free-badge">Free</span>}
                    </div>
                    <span className="text-xs" style={{ color: 'hsl(var(--muted))' }}>{m.date} · {m.time}</span>
                  </div>

                  {/* Teams and scores */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex flex-col items-center gap-2 flex-1">
                      {getTeamCrest(m.home)}
                      <span className="font-semibold text-sm text-center">{m.home}</span>
                    </div>

                    <div className="flex items-center gap-4 mx-4">
                      <div className="flex flex-col items-center gap-1">
                        <button
                          onClick={() => adjustScore(m.id, 'home', 1)}
                          disabled={locked}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-all"
                          style={{
                            background: 'hsl(var(--bg2))',
                            border: '1px solid hsl(var(--border))',
                            color: 'hsl(var(--muted))',
                            cursor: locked ? 'not-allowed' : 'pointer',
                            opacity: locked ? 0.3 : 1,
                            pointerEvents: locked ? 'none' : 'auto'
                          }}
                        >
                          <i className="fas fa-plus" style={{ fontSize: '10px' }}></i>
                        </button>
                        <div
                          style={{
                            fontFamily: "'Oswald', sans-serif",
                            fontSize: '2rem',
                            fontWeight: 700,
                            color: 'hsl(var(--accent))',
                            minWidth: '40px',
                            textAlign: 'center',
                            lineHeight: 1
                          }}
                        >
                          {pred.home !== null ? pred.home : '-'}
                        </div>
                        <button
                          onClick={() => adjustScore(m.id, 'home', -1)}
                          disabled={locked}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-all"
                          style={{
                            background: 'hsl(var(--bg2))',
                            border: '1px solid hsl(var(--border))',
                            color: 'hsl(var(--muted))',
                            cursor: locked ? 'not-allowed' : 'pointer',
                            opacity: locked ? 0.3 : 1,
                            pointerEvents: locked ? 'none' : 'auto'
                          }}
                        >
                          <i className="fas fa-minus" style={{ fontSize: '10px' }}></i>
                        </button>
                      </div>

                      <span className="text-lg font-bold" style={{ color: 'hsl(var(--border))' }}>vs</span>

                      <div className="flex flex-col items-center gap-1">
                        <button
                          onClick={() => adjustScore(m.id, 'away', 1)}
                          disabled={locked}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-all"
                          style={{
                            background: 'hsl(var(--bg2))',
                            border: '1px solid hsl(var(--border))',
                            color: 'hsl(var(--muted))',
                            cursor: locked ? 'not-allowed' : 'pointer',
                            opacity: locked ? 0.3 : 1,
                            pointerEvents: locked ? 'none' : 'auto'
                          }}
                        >
                          <i className="fas fa-plus" style={{ fontSize: '10px' }}></i>
                        </button>
                        <div
                          style={{
                            fontFamily: "'Oswald', sans-serif",
                            fontSize: '2rem',
                            fontWeight: 700,
                            color: 'hsl(var(--accent))',
                            minWidth: '40px',
                            textAlign: 'center',
                            lineHeight: 1
                          }}
                        >
                          {pred.away !== null ? pred.away : '-'}
                        </div>
                        <button
                          onClick={() => adjustScore(m.id, 'away', -1)}
                          disabled={locked}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-all"
                          style={{
                            background: 'hsl(var(--bg2))',
                            border: '1px solid hsl(var(--border))',
                            color: 'hsl(var(--muted))',
                            cursor: locked ? 'not-allowed' : 'pointer',
                            opacity: locked ? 0.3 : 1,
                            pointerEvents: locked ? 'none' : 'auto'
                          }}
                        >
                          <i className="fas fa-minus" style={{ fontSize: '10px' }}></i>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-2 flex-1">
                      {getTeamCrest(m.away)}
                      <span className="font-semibold text-sm text-center">{m.away}</span>
                    </div>
                  </div>

                  {/* Community prediction bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1" style={{ color: 'hsl(var(--muted))' }}>
                      <span>Home {m.homeWin}%</span>
                      <span>Draw {m.draw}%</span>
                      <span>Away {m.awayWin}%</span>
                    </div>
                    <div className="flex h-2 rounded-full overflow-hidden" style={{ background: 'hsl(var(--bg))' }}>
                      <div style={{ width: `${m.homeWin}%`, background: 'hsl(var(--accent))', transition: 'width 0.5s' }}></div>
                      <div style={{ width: `${m.draw}%`, background: 'hsl(var(--accent2))', transition: 'width 0.5s' }}></div>
                      <div style={{ width: `${m.awayWin}%`, background: 'hsl(var(--danger))', opacity: 0.7, transition: 'width 0.5s' }}></div>
                    </div>
                  </div>

                  {/* Status indicator */}
                  {pred.home !== null && pred.away !== null && !locked ? (
                    <div className="flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold" style={{ background: isPremiumMatch ? 'rgba(255,215,64,0.08)' : 'rgba(0,230,118,0.08)', color: isPremiumMatch ? 'hsl(var(--premium))' : 'hsl(var(--accent))' }}>
                      <i className="fas fa-check-circle"></i>
                      Your prediction: {pred.home} - {pred.away}{isPremiumMatch ? ' · 2x points' : ''}
                    </div>
                  ) : !locked ? (
                    <div className="flex items-center justify-center gap-2 py-2 rounded-lg text-xs" style={{ background: 'rgba(255,255,255,0.03)', color: 'hsl(var(--muted))' }}>
                      <i className="fas fa-hand-pointer"></i> Select scores to predict
                    </div>
                  ) : null}

                  {/* Premium lock overlay */}
                  {locked && (
                    <div
                      onClick={() => setShowUpgradeModal(true)}
                      className="absolute inset-0 rounded-2xl flex flex-col items-center justify-end pb-6 cursor-pointer"
                      style={{ background: 'linear-gradient(180deg,transparent 30%,rgba(7,13,10,0.92) 70%)', zIndex: 5 }}
                    >
                      <div className="flex flex-col items-center gap-2 mb-2">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center premium-glow" style={{ background: 'linear-gradient(135deg,rgba(255,215,64,0.2),rgba(255,170,0,0.15))' }}>
                          <i className="fas fa-crown text-lg" style={{ color: 'hsl(var(--premium))' }}></i>
                        </div>
                        <span className="text-sm font-bold" style={{ color: 'hsl(var(--premium))', fontFamily: "'Oswald', sans-serif" }}>PREMIUM ONLY</span>
                        <span className="text-xs" style={{ color: 'hsl(var(--muted))' }}>Upgrade to unlock this prediction</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                const count = Object.values(userPredictions).filter(p => p.home !== null && p.away !== null).length;
                if (count > 0) {
                  setUserPoints(prev => prev + count * 10);
                }
              }}
              className="px-10 py-4 rounded-full text-base font-bold transition-all hover:scale-105"
              style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--bg))', border: 'none', cursor: 'pointer', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em', fontSize: '1.1rem' }}
            >
              SUBMIT ALL PREDICTIONS
            </button>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'hsl(var(--muted))' }}>
              <i className="fas fa-info-circle"></i>
              Premium predictions earn <span style={{ color: 'hsl(var(--premium))', fontWeight: 700 }}>2x points</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Matches Section */}
      <section id="live" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal flex items-center gap-3 mb-10">
            <span className="live-dot"></span>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>LIVE MATCHES</h2>
            <div className="flex-1 h-px ml-4" style={{ background: 'hsl(var(--border))' }}></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveMatches.map(m => (
              <div key={m.id} className="match-card reveal rounded-2xl p-5" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-2 py-1 rounded-md" style={{ background: 'rgba(255,82,82,0.1)', color: 'hsl(var(--danger))' }}>
                    {m.league}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="live-dot"></span>
                    <span className="text-sm font-bold" style={{ color: 'hsl(var(--danger))' }}>{m.minute}'</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    {getTeamCrest(m.home)}
                    <span className="font-semibold text-sm truncate">{m.home}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--fg))' }}>
                      {m.homeScore}
                    </span>
                    <span className="text-sm" style={{ color: 'hsl(var(--muted))' }}>-</span>
                    <span className="text-2xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--fg))' }}>
                      {m.awayScore}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <span className="font-semibold text-sm truncate text-right">{m.away}</span>
                    {getTeamCrest(m.away)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,hsl(var(--border)),transparent)', maxWidth: '1280px', margin: '0 auto' }}></div>

      {/* Results Section */}
      <section id="results" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal flex items-center gap-3 mb-10">
            <i className="fas fa-flag-checkered" style={{ color: 'hsl(var(--accent2))' }}></i>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>RECENT RESULTS</h2>
            <div className="flex-1 h-px ml-4" style={{ background: 'hsl(var(--border))' }}></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastResults.map((r, i) => {
              const exactScore = r.userPred.home === r.homeScore && r.userPred.away === r.awayScore;
              const correctResult = (r.userPred.home > r.userPred.away && r.homeScore > r.awayScore) || (r.userPred.home < r.userPred.away && r.homeScore < r.awayScore) || (r.userPred.home === r.userPred.away && r.homeScore === r.awayScore);

              let badgeClass = '';
              let badgeText = '';
              let badgeColor = '';

              if (exactScore) {
                badgeClass = 'badge-correct';
                badgeText = 'EXACT SCORE';
                badgeColor = 'rgba(0,230,118,0.15)';
              } else if (correctResult) {
                badgeClass = 'badge-partial';
                badgeText = 'CORRECT RESULT';
                badgeColor = 'rgba(255,215,64,0.15)';
              } else {
                badgeClass = 'badge-wrong';
                badgeText = 'WRONG';
                badgeColor = 'rgba(255,82,82,0.15)';
              }

              return (
                <div key={i} className="match-card reveal rounded-xl p-4" style={{ background: 'hsl(var(--card))', border: `1px solid ${r.tier === 'premium' ? 'rgba(255,215,64,0.25)' : 'hsl(var(--border))'}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: 'hsl(var(--muted))' }}>{r.league}</span>
                      {r.tier === 'premium' && <span className="premium-badge"><i className="fas fa-crown" style={{ fontSize: '7px' }}></i> 2x</span>}
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: badgeColor }}>
                      {badgeText} +{r.points}pts
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1">
                      {getTeamCrest(r.home)}
                      <span className="text-sm font-semibold">{r.home}</span>
                    </div>
                    <div className="flex items-center gap-2 mx-4">
                      <span className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>{r.homeScore}</span>
                      <span className="text-sm" style={{ color: 'hsl(var(--muted))' }}>-</span>
                      <span className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>{r.awayScore}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-1 justify-end">
                      <span className="text-sm font-semibold">{r.away}</span>
                      {getTeamCrest(r.away)}
                    </div>
                  </div>
                  <div className="text-center mt-2 text-xs" style={{ color: 'hsl(var(--muted))' }}>
                    Your prediction: {r.userPred.home} - {r.userPred.away}{r.tier === 'premium' ? ' · 2x' : ''}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,hsl(var(--border)),transparent)', maxWidth: '1280px', margin: '0 auto' }}></div>

      {/* Leaderboard Section */}
      <section id="leaderboard" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <i className="fas fa-trophy" style={{ color: 'hsl(var(--accent2))' }}></i>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>LEADERBOARD</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {leaderboardData.weekly.slice(0, 3).map((p, i) => {
              const colors = ['hsl(var(--accent2))', '#C0C0C0', '#CD7F32'];
              return (
                <div
                  key={i}
                  className="reveal flex flex-col items-center rounded-2xl p-6 pt-8 relative"
                  style={{
                    background: 'hsl(var(--card))',
                    border: `1px solid ${i === 0 ? 'rgba(255,215,64,0.3)' : 'hsl(var(--border))'}`
                  }}
                >
                  <div
                    className="absolute -top-4 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: colors[i], color: 'hsl(var(--bg))', fontFamily: "'Oswald', sans-serif" }}
                  >
                    {i + 1}
                  </div>
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mb-3"
                    style={{ background: '#333', color: '#FFF', fontFamily: "'Oswald', sans-serif", border: `3px solid ${colors[i]}` }}
                  >
                    {p.name.charAt(0)}
                  </div>
                  <h4 className="font-bold text-sm mb-1 flex items-center gap-2" style={{ fontFamily: "'Oswald', sans-serif" }}>
                    {p.name}
                    {p.tier === 'premium' && <i className="fas fa-crown text-xs" style={{ color: 'hsl(var(--premium))' }}></i>}
                  </h4>
                  <div className="text-2xl font-bold mb-2" style={{ fontFamily: "'Oswald', sans-serif", color: colors[i] }}>
                    {p.points.toLocaleString()}
                  </div>
                  <div className="flex gap-4 text-xs" style={{ color: 'hsl(var(--muted))' }}>
                    <span>{p.accuracy}% acc</span>
                    <span>{p.streak} streak</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold" style={{ background: 'rgba(255,215,64,0.08)', border: '1px solid rgba(255,215,64,0.25)', color: 'hsl(var(--premium))' }}>
              <i className="fas fa-crown"></i> PREMIUM
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "'Oswald', sans-serif" }}>
              GET THE <span style={{ color: 'hsl(var(--premium))' }}>WINNING EDGE</span>
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'hsl(var(--muted))', lineHeight: '1.7' }}>
              Free predictions give you the basics. Premium unlocks expert insights, AI confidence ratings, and double points that make the real difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="reveal rounded-2xl p-8" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,230,118,0.1)' }}>
                  <i className="fas fa-futbol text-lg" style={{ color: 'hsl(var(--accent))' }}></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>FREE</h3>
                  <p className="text-sm" style={{ color: 'hsl(var(--muted))' }}>Get started for free</p>
                </div>
              </div>
              <div className="text-4xl font-bold mb-6" style={{ fontFamily: "'Oswald', sans-serif" }}>
                $0<span className="text-lg" style={{ color: 'hsl(var(--muted))' }}>/mo</span>
              </div>
              <div className="space-y-4 mb-8">
                {['3 free match predictions per day', 'Community prediction bars', 'Basic leaderboard access', 'Standard point rewards'].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <i className="fas fa-check" style={{ color: 'hsl(var(--accent))' }}></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <button
                className="w-full py-3 rounded-xl text-sm font-bold"
                style={{ background: 'hsl(var(--bg2))', color: 'hsl(var(--fg))', border: '1px solid hsl(var(--border))', cursor: 'pointer', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em' }}
              >
                CURRENT PLAN
              </button>
            </div>

            {/* Premium Plan */}
            <div className="reveal pricing-card shimmer rounded-2xl p-8" style={{ background: 'hsl(var(--card))', border: '2px solid rgba(255,215,64,0.25)' }}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center premium-glow" style={{ background: 'linear-gradient(135deg,rgba(255,215,64,0.2),rgba(255,170,0,0.15))' }}>
                    <i className="fas fa-crown text-lg" style={{ color: 'hsl(var(--premium))' }}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--premium))' }}>PREMIUM</h3>
                    <p className="text-sm" style={{ color: 'hsl(var(--muted))' }}>Full access, real edge</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: 'hsl(var(--premium))', color: 'hsl(var(--bg))' }}>POPULAR</span>
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--premium))' }}>$5.99</span>
                <span className="text-lg" style={{ color: 'hsl(var(--muted))' }}>/mo</span>
                <span className="text-sm line-through ml-2" style={{ color: 'hsl(var(--muted))' }}>$9.99</span>
              </div>
              <div className="space-y-4 mb-8">
                {[
                  '<strong>Unlimited</strong> match predictions',
                  '<strong style="color:hsl(var(--premium))">2x points</strong> on correct predictions',
                  '<strong style="color:hsl(var(--premium))">Expert analysis</strong> & key insights',
                  '<strong style="color:hsl(var(--premium))">AI confidence</strong> ratings per match',
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <i className="fas fa-check-circle" style={{ color: 'hsl(var(--premium))' }}></i>
                    <span dangerouslySetInnerHTML={{ __html: feature }}></span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowUpgradeModal(true)}
                className="w-full py-4 rounded-xl text-base font-bold transition-all hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg,#ffd740,#ffab00)', color: 'hsl(var(--bg))', border: 'none', cursor: 'pointer', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em', fontSize: '1.05rem' }}
              >
                <i className="fas fa-crown mr-2"></i>UPGRADE NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,hsl(var(--border)),transparent)', maxWidth: '1280px', margin: '0 auto' }}></div>

      {/* Stats Section */}
      <section id="stats" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal flex items-center gap-3 mb-10">
            <i className="fas fa-chart-line" style={{ color: 'hsl(var(--accent))' }}></i>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>YOUR STATISTICS</h2>
            <div className="flex-1 h-px ml-4" style={{ background: 'hsl(var(--border))' }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="rounded-2xl p-6 reveal" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold" style={{ color: 'hsl(var(--muted))' }}>Total Points</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,230,118,0.1)' }}>
                  <i className="fas fa-star" style={{ color: 'hsl(var(--accent))' }}></i>
                </div>
              </div>
              <div className="text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--accent))' }}>1,240</div>
              <div className="text-sm mt-2" style={{ color: 'hsl(var(--muted))' }}>
                <span style={{ color: 'hsl(var(--accent))' }}>+85</span> this week
              </div>
            </div>

            <div className="rounded-2xl p-6 reveal" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold" style={{ color: 'hsl(var(--muted))' }}>Prediction Accuracy</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,215,64,0.1)' }}>
                  <i className="fas fa-bullseye" style={{ color: 'hsl(var(--accent2))' }}></i>
                </div>
              </div>
              <div className="text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--accent2))' }}>67%</div>
              <div className="mt-3">
                <div className="stat-bar" style={{ background: 'hsl(var(--bg))' }}>
                  <div className="stat-fill" style={{ background: 'hsl(var(--accent2))', width: '67%' }}></div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-6 reveal" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold" style={{ color: 'hsl(var(--muted))' }}>Current Streak</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,82,82,0.1)' }}>
                  <i className="fas fa-fire" style={{ color: 'hsl(var(--danger))' }}></i>
                </div>
              </div>
              <div className="text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--accent2))' }}>
                5 <span className="text-lg" style={{ color: 'hsl(var(--muted))' }}>in a row</span>
              </div>
              <div className="text-sm mt-2" style={{ color: 'hsl(var(--muted))' }}>Best: 11 in a row</div>
            </div>

            <div className="rounded-2xl p-6 reveal" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold" style={{ color: 'hsl(var(--muted))' }}>Account Tier</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,230,118,0.1)' }}>
                  <i className="fas fa-futbol" style={{ color: 'hsl(var(--accent))' }}></i>
                </div>
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--fg))' }}>
                {isPremium ? 'PREMIUM' : 'FREE'}
              </div>
              <button
                onClick={() => !isPremium && setShowUpgradeModal(true)}
                className="text-xs mt-2 px-3 py-1 rounded-full font-semibold"
                style={{
                  background: isPremium ? 'rgba(0,230,118,0.1)' : 'rgba(255,215,64,0.06)',
                  color: isPremium ? 'hsl(var(--accent))' : 'hsl(var(--premium))',
                  border: isPremium ? '1px solid rgba(0,230,118,0.2)' : '1px solid rgba(255,215,64,0.25)',
                  cursor: isPremium ? 'default' : 'pointer'
                }}
              >
                {isPremium ? 'Active' : 'Upgrade'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 reveal" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <h3 className="text-lg font-bold mb-6" style={{ fontFamily: "'Oswald', sans-serif" }}>PREDICTION BREAKDOWN</h3>
              <div className="space-y-4">
                {[
                  { label: 'Exact Score', value: 23, color: 'hsl(var(--accent))' },
                  { label: 'Correct Result', value: 44, color: 'hsl(var(--accent2))' },
                  { label: 'Wrong', value: 33, color: 'hsl(var(--danger))' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span style={{ color: 'hsl(var(--fg))' }}>{item.label}</span>
                      <span style={{ color: item.color, fontWeight: 700 }}>{item.value}%</span>
                    </div>
                    <div className="stat-bar" style={{ background: 'hsl(var(--bg))' }}>
                      <div className="stat-fill" style={{ background: item.color, width: `${item.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-6 reveal" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
              <h3 className="text-lg font-bold mb-6" style={{ fontFamily: "'Oswald', sans-serif" }}>POINTS HISTORY</h3>
              <div className="text-center text-sm" style={{ color: 'hsl(var(--muted))', padding: '60px 20px' }}>
                <i className="fas fa-chart-line text-3xl mb-4" style={{ color: 'hsl(var(--accent))', display: 'block' }}></i>
                Points history chart will render here
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6" style={{ background: 'hsl(var(--bg2))', borderTop: '1px solid hsl(var(--border))' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--accent))' }}>
                  <i className="fas fa-futbol text-xs" style={{ color: 'hsl(var(--bg))' }}></i>
                </div>
                <span className="text-lg font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>
                  MATCH<span style={{ color: 'hsl(var(--accent))' }}>MIND</span>
                </span>
              </div>
              <p className="text-sm" style={{ color: 'hsl(var(--muted))', lineHeight: '1.7' }}>
                The ultimate football prediction platform. Test your knowledge against the best.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-4" style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.1em', color: 'hsl(var(--muted))' }}>PLATFORM</h4>
              <div className="space-y-2">
                <a href="#predictions" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Predictions</a>
                <a href="#live" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Live Scores</a>
                <a href="#leaderboard" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Leaderboard</a>
                <a href="#stats" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Statistics</a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-4" style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.1em', color: 'hsl(var(--muted))' }}>PREMIUM</h4>
              <div className="space-y-2">
                <a href="#premium" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Features</a>
                <button onClick={() => setShowUpgradeModal(true)} className="block text-sm" style={{ color: 'hsl(var(--premium))', textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  Upgrade
                </button>
                <a href="#" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Pricing</a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-4" style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.1em', color: 'hsl(var(--muted))' }}>CONNECT</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted))', textDecoration: 'none' }} aria-label="Twitter">
                  <i className="fab fa-x-twitter"></i>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted))', textDecoration: 'none' }} aria-label="Discord">
                  <i className="fab fa-discord"></i>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted))', textDecoration: 'none' }} aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6" style={{ borderTop: '1px solid hsl(var(--border))' }}>
            <p className="text-xs text-center" style={{ color: 'hsl(var(--muted))' }}>
              2024 MatchMind. All rights reserved. Not affiliated with any football association.
            </p>
          </div>
        </div>
      </footer>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.75)' }}
          onClick={() => setShowUpgradeModal(false)}
        >
          <div
            className="rounded-3xl p-9 max-w-sm w-92"
            style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center premium-glow" style={{ background: 'linear-gradient(135deg,rgba(255,215,64,0.2),rgba(255,170,0,0.1))' }}>
                  <i className="fas fa-crown" style={{ color: 'hsl(var(--premium))' }}></i>
                </div>
                <h3 className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>UPGRADE TO PREMIUM</h3>
              </div>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'hsl(var(--bg2))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted))', cursor: 'pointer' }}
              >
                <i className="fas fa-xmark"></i>
              </button>
            </div>

            <p className="text-sm mb-6" style={{ color: 'hsl(var(--muted))', lineHeight: '1.7' }}>
              Unlock expert analysis, higher accuracy predictions, and exclusive insights that give you the edge over other players.
            </p>

            {/* Pricing options */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div
                onClick={() => setSelectedPlan('monthly')}
                className="rounded-xl p-5 cursor-pointer transition-all"
                style={{
                  background: 'hsl(var(--bg2))',
                  border: `2px solid ${selectedPlan === 'monthly' ? 'hsl(var(--accent))' : 'hsl(var(--border))'}`
                }}
              >
                <div className="text-xs font-semibold mb-2" style={{ color: 'hsl(var(--muted))' }}>MONTHLY</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--fg))' }}>$9.99</span>
                  <span className="text-sm" style={{ color: 'hsl(var(--muted))' }}>/mo</span>
                </div>
              </div>
              <div
                onClick={() => setSelectedPlan('yearly')}
                className="rounded-xl p-5 cursor-pointer transition-all"
                style={{
                  background: 'rgba(255,215,64,0.06)',
                  border: `2px solid ${selectedPlan === 'yearly' ? 'rgba(255,215,64,0.5)' : 'rgba(255,215,64,0.25)'}`
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold" style={{ color: 'hsl(var(--muted))' }}>YEARLY</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'hsl(var(--premium))', color: 'hsl(var(--bg))' }}>SAVE 40%</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: 'hsl(var(--premium))' }}>$5.99</span>
                  <span className="text-sm" style={{ color: 'hsl(var(--muted))' }}>/mo</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {[
                'All premium predictions with expert analysis',
                'AI-powered confidence ratings per match',
                'Detailed form guides and head-to-head stats',
                'Early access to predictions (24h before free users)',
                '2x points multiplier on correct predictions',
                'Ad-free experience across the platform'
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle" style={{ color: 'hsl(var(--premium))' }}></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setIsPremium(true);
                setShowUpgradeModal(false);
              }}
              className="w-full py-4 rounded-xl text-base font-bold transition-all hover:scale-[1.02]"
              style={{ background: 'linear-gradient(135deg,#ffd740,#ffab00)', color: 'hsl(var(--bg))', border: 'none', cursor: 'pointer', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em', fontSize: '1.1rem' }}
            >
              <i className="fas fa-crown mr-2"></i>ACTIVATE PREMIUM
            </button>
            <p className="text-xs text-center mt-3" style={{ color: 'hsl(var(--muted))' }}>Cancel anytime. No questions asked.</p>
          </div>
        </div>
      )}
    </div>
  );
}
