'use client'

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from 'react'

type Language = 'fr' | 'en'

interface LangContextType {
  lang: Language
  setLang: (lang: Language) => void
}

const LangContext = createContext<LangContextType>({
  lang: 'fr',
  setLang: () => {},
})

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

function getInitialLang(): Language {
  const val = getCookie('googtrans')
  if (val && val.endsWith('/en')) return 'en'
  return 'fr'
}

// Le cookie est notre source de vérité : il est posé avant le rechargement de
// la page. Ce store externe évite tout décalage d'hydratation (le serveur rend
// toujours « fr », le client bascule sur « en » juste après).
const subscribe = () => () => {}
const getSnapshot = (): Language => getInitialLang()
const getServerSnapshot = (): Language => 'fr'

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setLang = useCallback((newLang: Language) => {
    if (newLang === getInitialLang()) return

    // On écrit le cookie sur tous les domaines possibles (hôte, hôte sans www,
    // domaine racine) : Google Translate en pose parfois un différent de celui
    // qu'on supprime, ce qui bloquait le retour au français.
    const host = window.location.hostname
    const rootDomain = host.replace(/^www\./, '')
    const value = newLang === 'en' ? '/fr/en' : '/fr/fr'
    const scopes = [
      `path=/`,
      `domain=${host}; path=/`,
      `domain=.${host}; path=/`,
      ...(rootDomain !== host
        ? [`domain=${rootDomain}; path=/`, `domain=.${rootDomain}; path=/`]
        : []),
    ]

    for (const scope of scopes) {
      document.cookie = `googtrans=${value}; ${scope}`
    }

    window.location.reload()
  }, [])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
