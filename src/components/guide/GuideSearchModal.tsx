'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Modal } from '@heroui/react'
import { FileText, Search } from 'lucide-react'

interface SearchEntry {
  slug: string
  title: string
  description: string
  headings: string
}

interface GuideSearchModalProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
}

export default function GuideSearchModal({ isOpen, onOpenChange }: GuideSearchModalProps) {
  const t = useTranslations('search')
  const locale = useLocale()
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState<SearchEntry[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  // Reset state when modal opens (adjust state during render)
  const [prevIsOpen, setPrevIsOpen] = useState(false)
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen)
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
    }
  }

  // Load search index
  useEffect(() => {
    if (!isOpen) return
    fetch(`/search-index/${locale}.json`)
      .then((res) => res.json())
      .then((data: SearchEntry[]) => {
        setEntries(data)
        setActiveIndex(0)
      })
      .catch(() => setEntries([]))
  }, [isOpen, locale])

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Filter results
  const results = useMemo(() => {
    if (!query.trim()) return entries
    const q = query.toLowerCase()
    return entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q)
        || e.headings.toLowerCase().includes(q)
        || e.description.toLowerCase().includes(q),
    )
  }, [query, entries])

  const navigate = useCallback(
    (slug: string) => {
      onOpenChange(false)
      router.push(`/guide/${slug}`)
    },
    [onOpenChange, router],
  )

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % results.length)
      }
      else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + results.length) % results.length)
      }
      else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault()
        navigate(results[activeIndex].slug)
      }
    },
    [results, activeIndex, navigate],
  )

  return (
    <Modal.Backdrop
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      variant="blur"
      className={'z-9999'}
    >
      <Modal.Container placement="top" aria-label="Guide Search">
        <Modal.Dialog className="sm:max-w-xl">
          {/* Search input area */}
          <div className="flex items-center gap-3 px-4 py-3">
            <Search className="size-5 text-muted shrink-0" />
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent outline-none text-base placeholder:text-muted"
              placeholder={t('placeholder')}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActiveIndex(0) }}
              onKeyDown={handleKeyDown}
            />
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded border border-default text-xs text-muted font-mono">
              {t('escHint')}
            </kbd>
          </div>

          {/* Results */}
          <div className="border-t border-default max-h-80 overflow-y-auto">
            {results.length === 0
              ? (
                <div className="px-4 py-8 text-center text-sm text-muted">
                  {t('noResults')}
                </div>
              )
              : (
                <ul className="py-2">
                  {results.map((entry, idx) => (
                    <li key={entry.slug}>
                      <button
                        type="button"
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                          idx === activeIndex
                            ? 'bg-default/50'
                            : 'hover:bg-default/30'
                        }`}
                        onClick={() => navigate(entry.slug)}
                        onMouseEnter={() => setActiveIndex(idx)}
                      >
                        <FileText className="size-4 text-muted shrink-0" />
                        <span className="text-sm font-medium truncate">{entry.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
          </div>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  )
}
