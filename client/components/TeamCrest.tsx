import { TEAM_COLORS } from '@/data/constants';

interface TeamCrestProps {
  name: string;
}

export function TeamCrest({ name }: TeamCrestProps) {
  const colors = TEAM_COLORS[name] || ['#333', '#FFF'];
  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
      style={{ background: colors[0], color: colors[1], border: '2px solid rgba(255,255,255,0.1)' }}
    >
      {name.charAt(0)}
    </div>
  );
}
