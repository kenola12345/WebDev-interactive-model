import { useSyncExternalStore } from 'react'

// Tiny localStorage-backed store. No backend, no accounts: progress lives in the browser.
const KEY = 'web-engineering-academy:v1'
const empty = { done: {}, cards: {}, quiz: {}, answers: {}, last: null }

function load() {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return empty
  }
}

let state = load()
const listeners = new Set()

function set(next) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* private mode or storage blocked: keep in-memory only */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useProgress = () => useSyncExternalStore(subscribe, () => state)

export const actions = {
  toggleDone: (id) => set({ ...state, done: { ...state.done, [id]: !state.done[id] } }),
  setCard: (id, v) => set({ ...state, cards: { ...state.cards, [id]: v } }),
  setQuiz: (id, ok) => set({ ...state, quiz: { ...state.quiz, [id]: ok } }),
  setAnswer: (id, text, score) => set({ ...state, answers: { ...state.answers, [id]: { text, score } } }),
  setLast: (id) => state.last !== id && set({ ...state, last: id }),
  reset: () => set({ ...empty }),
}
