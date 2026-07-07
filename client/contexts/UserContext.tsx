import { createContext, useContext, useState, ReactNode } from 'react';

interface UserContextType {
  isPremium: boolean;
  setIsPremium: (value: boolean) => void;
  userPoints: number;
  setUserPoints: (value: number) => void;
  userPredictions: Record<string, { home: number | null; away: number | null }>;
  setUserPredictions: (value: Record<string, { home: number | null; away: number | null }> | ((prev: Record<string, { home: number | null; away: number | null }>) => Record<string, { home: number | null; away: number | null }>)) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [isPremium, setIsPremium] = useState(false);
  const [userPoints, setUserPoints] = useState(1240);
  const [userPredictions, setUserPredictions] = useState<Record<string, { home: number | null; away: number | null }>>({});

  return (
    <UserContext.Provider value={{ isPremium, setIsPremium, userPoints, setUserPoints, userPredictions, setUserPredictions }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}
