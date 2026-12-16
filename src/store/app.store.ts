import { create } from "zustand"

type AppStateType = {
  status: string
  error: string | null
  currentPathname: string

  setStatus: (value: string) => void
  setError: (value: string | null) => void
  setCurrentPathname: (value: string) => void
}

export const useAppStore = create<AppStateType>(set => ({
  status: "success",
  error: null,
  currentPathname: "/",
  setStatus(value: string) {
    set({ status: value })
  },
  setError(value: string | null) {
    set({ error: value })
  },
  setCurrentPathname(value: string) {
    set({ currentPathname: value })
  },
}))
