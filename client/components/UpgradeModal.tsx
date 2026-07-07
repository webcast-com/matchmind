import { useUser } from '@/contexts/UserContext';
import { useUpgrade } from '@/contexts/UpgradeContext';

export function UpgradeModal() {
  const { setIsPremium } = useUser();
  const { showUpgradeModal, setShowUpgradeModal, selectedPlan, setSelectedPlan } = useUpgrade();

  if (!showUpgradeModal) return null;

  return (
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
  );
}
