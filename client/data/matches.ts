export const UPCOMING_MATCHES = [
  { id: 'u1', home: 'Liverpool', away: 'Man City', date: 'Sat 14 Dec', time: '17:30', league: 'Premier League', homeWin: 35, draw: 25, awayWin: 40, tier: 'premium' as const },
  { id: 'u2', home: 'Tottenham', away: 'Newcastle', date: 'Sat 14 Dec', time: '15:00', league: 'Premier League', homeWin: 40, draw: 28, awayWin: 32, tier: 'free' as const },
  { id: 'u3', home: 'Real Madrid', away: 'Barcelona', date: 'Sun 15 Dec', time: '21:00', league: 'La Liga', homeWin: 38, draw: 26, awayWin: 36, tier: 'premium' as const },
  { id: 'u4', home: 'Juventus', away: 'Inter', date: 'Sun 15 Dec', time: '20:45', league: 'Serie A', homeWin: 30, draw: 35, awayWin: 35, tier: 'premium' as const },
  { id: 'u5', home: 'Aston Villa', away: 'Brighton', date: 'Sat 14 Dec', time: '15:00', league: 'Premier League', homeWin: 45, draw: 28, awayWin: 27, tier: 'free' as const },
];

export const LIVE_MATCHES = [
  { id: 'l1', home: 'Arsenal', away: 'Chelsea', homeScore: 2, awayScore: 1, minute: 67, league: 'Premier League' },
  { id: 'l2', home: 'Barcelona', away: 'Atletico', homeScore: 1, awayScore: 1, minute: 45, league: 'La Liga' },
  { id: 'l3', home: 'Bayern', away: 'Dortmund', homeScore: 3, awayScore: 0, minute: 78, league: 'Bundesliga' },
];

export const PAST_RESULTS = [
  { home: 'Man City', away: 'Arsenal', homeScore: 1, awayScore: 1, league: 'Premier League', userPred: { home: 2, away: 1 }, points: 5, tier: 'free' as const },
  { home: 'Liverpool', away: 'Real Madrid', homeScore: 2, awayScore: 0, league: 'Champions League', userPred: { home: 2, away: 0 }, points: 30, tier: 'premium' as const },
  { home: 'Barcelona', away: 'PSG', homeScore: 3, awayScore: 1, league: 'Champions League', userPred: { home: 2, away: 1 }, points: 15, tier: 'premium' as const },
  { home: 'Bayern', away: 'Inter', homeScore: 0, awayScore: 1, league: 'Champions League', userPred: { home: 2, away: 1 }, points: 5, tier: 'free' as const },
];

export const LEADERBOARD_DATA = {
  weekly: [
    { name: 'FootballGuru99', preds: 24, accuracy: 83, points: 480, streak: 7, tier: 'premium' as const },
    { name: 'GoalLinePro', preds: 22, accuracy: 77, points: 410, streak: 4, tier: 'premium' as const },
    { name: 'PitchReader', preds: 20, accuracy: 75, points: 370, streak: 5, tier: 'free' as const },
    { name: 'TacticalMind', preds: 24, accuracy: 71, points: 340, streak: 3, tier: 'premium' as const },
    { name: 'NetBuster', preds: 18, accuracy: 72, points: 310, streak: 6, tier: 'free' as const },
    { name: 'ScoreOracle', preds: 21, accuracy: 67, points: 290, streak: 2, tier: 'free' as const },
  ],
};
