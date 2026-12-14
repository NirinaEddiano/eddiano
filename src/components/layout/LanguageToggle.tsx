'use client'

import { motion } from 'framer-motion'
import { useLang } from '@/lib/i18n/LanguageContext'
import { Globe } from 'lucide-react'

type ToggleVariant = 'light' | 'dark'

export default function LanguageToggle({
  variant = 'light',
}: {
  variant?: ToggleVariant
}) {
  const { lang, setLang } = useLang()

  const isDark = variant === 'dark'

  return (
    <div className="notranslate flex items-center gap-1.5" translate="no">
      <Globe
        size={14}
        className={isDark ? 'text-gray-400' : 'text-white/50'}
      />
      <div
        role="group"
        aria-label="Langue du site / Website language"
        className={`relative flex items-center rounded-full border p-0.5 ${
          isDark
            ? 'border-gray-200 bg-gray-100'
            : 'border-white/20 bg-white/10'
        }`}
      >
        <div className="relative flex">
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            className={`absolute inset-y-0 rounded-full z-0 ${
              isDark ? 'bg-blue-600' : 'bg-blue-500'
            }`}
            style={{
              width: '50%',
              left: lang === 'fr' ? '0%' : '50%',
            }}
          />
          <button
            type="button"
            aria-label="Afficher le site en français"
            aria-pressed={lang === 'fr'}
            onClick={() => setLang('fr')}
            className={`relative z-10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
              lang === 'fr'
                ? 'text-white'
                : isDark
                  ? 'text-gray-400 hover:text-gray-700'
                  : 'text-white/50 hover:text-white/80'
            }`}
          >
            FR
          </button>
          <button
            type="button"
            aria-label="Show the website in English"
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
            className={`relative z-10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
              lang === 'en'
                ? 'text-white'
                : isDark
                  ? 'text-gray-400 hover:text-gray-700'
                  : 'text-white/50 hover:text-white/80'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </div>
  )
}
