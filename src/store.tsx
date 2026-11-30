import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Alien = {
  id: string; name: string; personality: string;
  parts: { body: string; eyes: string; antenna: string; color: string };
  createdAt: string
}
export type Placement = { placementId: string; alienId: string; mapTheme: string; xRatio: number; yRatio: number }
export type Mission = { id: string; isCompleted: boolean }
export type Inventory = { starShards: number; unlockedItems: string[] }
export type AbiterState = {
  aliens: Alien[]; placements: Placement[]; missions: Mission[];
  inventory: Inventory; mapTheme: string; settings: { sound: boolean; brightness: number }
}
const KEY = 'abiter:v1'
const initial: AbiterState = {
  aliens: [], placements: [],
  missions: [{ id: 'm_star_01', isCompleted: false }, { id: 'm_pattern_01', isCompleted: false }],
  inventory: { starShards: 0, unlockedItems: [] },
  mapTheme: 'moon', settings: { sound: false, brightness: 80 }
}
type Store = {
  state: AbiterState; addAlien: (alien: Alien) => void;
  setTheme: (theme: string) => void; setPlacement: (placement: Placement) => void;
  removePlacement: (id: string) => void; completeMission: (id: string) => void;
  updateSettings: (settings: Partial<AbiterState['settings']>) => void; reset: () => void
}
const Context = createContext<Store | null>(null)
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AbiterState>(() => {
    try {
      const raw = localStorage.getItem(KEY)
      return raw ? { ...initial, ...JSON.parse(raw) } : initial
    } catch { return initial }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  const value = useMemo<Store>(() => ({
    state,
    addAlien: alien => setState(s => ({ ...s, aliens: [alien, ...s.aliens] })),
    setTheme: mapTheme => setState(s => ({ ...s, mapTheme })),
    setPlacement: placement => setState(s => ({
      ...s, placements: [...s.placements.filter(p => p.alienId !== placement.alienId || p.mapTheme !== placement.mapTheme), placement]
    })),
    removePlacement: id => setState(s => ({ ...s, placements: s.placements.filter(p => p.placementId !== id) })),
    completeMission: id => setState(s => {
      const target = s.missions.find(m => m.id === id)
      if (!target || target.isCompleted) return s
      const reward = id === 'm_star_01' ? 10 : 0
      const unlocked = id === 'm_pattern_01' ? [...new Set([...s.inventory.unlockedItems, '우주 모자'])] : s.inventory.unlockedItems
      return {
        ...s,
        missions: s.missions.map(m => m.id === id ? { ...m, isCompleted: true } : m),
        inventory: { ...s.inventory, starShards: s.inventory.starShards + reward, unlockedItems: unlocked }
      }
    }),
    updateSettings: settings => setState(s => ({ ...s, settings: { ...s.settings, ...settings } })),
    reset: () => setState(initial)
  }), [state])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useAbiter() {
  const value = useContext(Context)
  if (!value) throw new Error('useAbiter must be used inside AppProvider')
  return value
}
