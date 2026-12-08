import {
  createContext,
  useContext,
} from "react"

import type {
  SeasonalTheme,
} from "../lib/siteSettings"

type SeasonalThemeContextValue = {
  seasonalTheme: SeasonalTheme
  halloweenMode: boolean
  christmasMode: boolean
}

const SeasonalThemeContext =
  createContext<SeasonalThemeContextValue>({
    seasonalTheme: "none",
    halloweenMode: false,
    christmasMode: false,
  })

export function SeasonalThemeProvider({
  seasonalTheme,
  children,
}: {
  seasonalTheme: SeasonalTheme
  children: React.ReactNode
}) {
  return (
    <SeasonalThemeContext.Provider
      value={{
        seasonalTheme,
        halloweenMode:
          seasonalTheme === "halloween",
        christmasMode:
          seasonalTheme === "christmas",
      }}
    >
      {children}
    </SeasonalThemeContext.Provider>
  )
}

export function useSeasonalTheme() {
  return useContext(
    SeasonalThemeContext,
  )
}