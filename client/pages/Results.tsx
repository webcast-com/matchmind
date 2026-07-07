import { useUser } from '@/contexts/UserContext';
import { useUpgrade } from '@/contexts/UpgradeContext';
import { TeamCrest } from '@/components/TeamCrest';
import { PAST_RESULTS } from '@/data/matches';

export default function Results() {
  const { userPredictions } = useUser();
  const { setShowUpgradeModal } = useUpgrade();

  return (
    <div style={{ background: 'hsl(var(--bg))' }} className="text-white min-h-screen">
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
            <a href="/#predictions" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Predictions</a>
            <a href="/live" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Live</a>
            <a href="/leaderboard" className="nav-link text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Leaderboard</a>
          </div>

          <button
            onClick={() => setShowUpgradeModal(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg,rgba(255,215,64,0.15),rgba(255,170,0,0.1))', color: 'hsl(var(--premium))', border: '1px solid rgba(255,215,64,0.25)', cursor: 'pointer' }}
          >
            <i className="fas fa-crown"></i>
            <span>Go Premium</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="reveal flex items-center gap-3 mb-10">
              <i className="fas fa-flag-checkered" style={{ color: 'hsl(var(--accent2))' }}></i>
              <h1 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>RECENT RESULTS</h1>
              <div className="flex-1 h-px ml-4" style={{ background: 'hsl(var(--border))' }}></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PAST_RESULTS.map((r, i) => {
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
                        <TeamCrest name={r.home} />
                        <span className="text-sm font-semibold">{r.home}</span>
                      </div>
                      <div className="flex items-center gap-2 mx-4">
                        <span className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>{r.homeScore}</span>
                        <span className="text-sm" style={{ color: 'hsl(var(--muted))' }}>-</span>
                        <span className="text-xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>{r.awayScore}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-1 justify-end">
                        <span className="text-sm font-semibold">{r.away}</span>
                        <TeamCrest name={r.away} />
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
      </main>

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
                <a href="/#predictions" className="block text-sm" style={{ color: 'hsl(var(--fg))', textDecoration: 'none' }}>Predictions</a>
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
