import { useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import { useUpgrade } from '@/contexts/UpgradeContext';
import { LEADERBOARD_DATA } from '@/data/matches';

export default function Leaderboard() {
  const { userPoints } = useUser();
  const { setShowUpgradeModal } = useUpgrade();
  const [currentLeaderboard, setCurrentLeaderboard] = useState('weekly');
  const leaderboardEntries = LEADERBOARD_DATA[currentLeaderboard as keyof typeof LEADERBOARD_DATA] || [];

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
            <a href="/leaderboard" className="nav-link active text-sm font-semibold" style={{ color: 'hsl(var(--muted))', textDecoration: 'none' }}>Leaderboard</a>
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
              <span>Go Premium</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <div className="flex items-center gap-3">
                <i className="fas fa-trophy" style={{ color: 'hsl(var(--accent2))' }}></i>
                <h1 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>LEADERBOARD</h1>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentLeaderboard('weekly')}
                  className={`tab-btn ${currentLeaderboard === 'weekly' ? 'active' : ''}`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setCurrentLeaderboard('monthly')}
                  className={`tab-btn ${currentLeaderboard === 'monthly' ? 'active' : ''}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setCurrentLeaderboard('alltime')}
                  className={`tab-btn ${currentLeaderboard === 'alltime' ? 'active' : ''}`}
                >
                  All Time
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {leaderboardEntries.map((entry, i) => (
                <div key={i} className="reveal rounded-xl p-5 flex items-center justify-between" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg font-bold text-lg" style={{ background: i === 0 ? 'rgba(255,215,64,0.15)' : i === 1 ? 'rgba(200,200,200,0.15)' : i === 2 ? 'rgba(205,127,50,0.15)' : 'hsl(var(--bg2))', color: i === 0 ? 'hsl(var(--premium))' : i === 1 ? 'hsl(var(--accent))' : i === 2 ? 'hsl(var(--danger))' : 'hsl(var(--muted))' }}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{entry.name}</div>
                      <div className="text-xs flex items-center gap-4" style={{ color: 'hsl(var(--muted))' }}>
                        <span>{entry.preds} predictions</span>
                        <span>·</span>
                        <span>{entry.accuracy}% accuracy</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-right">
                    <div>
                      <div className="text-sm" style={{ color: 'hsl(var(--muted))' }}>Streak</div>
                      <div className="text-2xl font-bold flex items-center gap-1" style={{ fontFamily: "'Oswald', sans-serif" }}>
                        {entry.streak}
                        <i className="fas fa-fire text-lg" style={{ color: 'hsl(var(--danger))' }}></i>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm" style={{ color: 'hsl(var(--muted))' }}>Points</div>
                      <div className="text-2xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: entry.tier === 'premium' ? 'hsl(var(--premium))' : 'hsl(var(--accent))' }}>
                        {entry.points}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
