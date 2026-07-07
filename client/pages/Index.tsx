import { useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { useUpgrade } from '@/contexts/UpgradeContext';
import { TeamCrest } from '@/components/TeamCrest';
import { useParticleAnimation } from '@/hooks/useParticleAnimation';
import { UPCOMING_MATCHES } from '@/data/matches';

export default function Index() {
  const { isPremium, userPoints, setUserPoints, userPredictions, setUserPredictions } = useUser();
  const { setShowUpgradeModal } = useUpgrade();
  const [currentTier, setCurrentTier] = useState('all');
  const canvasRef = useParticleAnimation();

  const adjustScore = (matchId: string, side: 'home' | 'away', delta: number) => {
    const match = UPCOMING_MATCHES.find(m => m.id === matchId);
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

  const filteredMatches = UPCOMING_MATCHES.filter(m => {
    if (currentTier !== 'all' && m.tier !== currentTier) return false;
    return true;
  });

  const freeCount = UPCOMING_MATCHES.filter(m => m.tier === 'free').length;
  const premiumCount = UPCOMING_MATCHES.filter(m => m.tier === 'premium').length;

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
            <a href="/live" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Live</a>
            <a href="/leaderboard" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Leaderboard</a>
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
                      <TeamCrest name={m.home} />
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
                      <TeamCrest name={m.away} />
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
                  setUserPoints(userPoints + count * 10);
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
                <a href="/live" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Live Scores</a>
                <a href="/leaderboard" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Leaderboard</a>
                <a href="/stats" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Statistics</a>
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
    </div>
  );
}
