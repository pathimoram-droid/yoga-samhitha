import { createContext, ReactNode, useContext } from 'react';

interface PracticeLinkContextValue {
  openPractice: (slug: string) => void;
  activePracticeSlug?: string;
}

const PracticeLinkContext = createContext<PracticeLinkContextValue>({
  openPractice: () => {},
  activePracticeSlug: undefined,
});

interface PracticeLinkProviderProps {
  openPractice: (slug: string) => void;
  activePracticeSlug?: string;
  children: ReactNode;
}

export function PracticeLinkProvider({
  openPractice,
  activePracticeSlug,
  children,
}: PracticeLinkProviderProps) {
  return (
    <PracticeLinkContext.Provider value={{ openPractice, activePracticeSlug }}>
      {children}
    </PracticeLinkContext.Provider>
  );
}

export function usePracticeLink(): PracticeLinkContextValue {
  return useContext(PracticeLinkContext);
}
