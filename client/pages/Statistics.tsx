import { useUser } from '@/contexts/UserContext';
import { useUpgrade } from '@/contexts/UpgradeContext';
import { useParticleAnimation } from '@/hooks/useParticleAnimation';

export default function Statistics() {
  const { isPremium, userPoints } = useUser();
  const { setShowUpgradeModal } = useUpgrade();
  const canvasRef = useParticleAnimation();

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

      {/* Main Content */}
      <main style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="reveal flex items-center gap-3 mb-10">
              <i className="fas fa-chart-line" style={{ color: 'hsl(var(--accent))' }}></i>
              <h1 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>YOUR STATISTICS</h1>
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
                <div className="relative h-64 flex items-center justify-center">
                  <canvas ref={canvasRef} className="absolute inset-0" style={{ pointerEvents: 'none' }}></canvas>
                  <div className="text-center text-sm z-10" style={{ color: 'hsl(var(--muted))' }}>
                    <i className="fas fa-chart-line text-3xl mb-4" style={{ color: 'hsl(var(--accent))', display: 'block' }}></i>
                    Points history visualization
                  </div>
                </div>
              </div>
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
