'use client'

import { useMemo, useState } from 'react'
import { Check, CheckSquare } from 'lucide-react'

const STORAGE_KEY = 'hanaon-packing-checklist'
const items = ['성경', '세면도구', '수건', '여벌옷', '충전기', '개인 상비약']

function readSavedItems() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

export default function PackingChecklist() {
  const [checkedItems, setCheckedItems] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    return readSavedItems()
  })
  const checkedSet = useMemo(() => new Set(checkedItems), [checkedItems])

  function toggleItem(item: string) {
    const nextItems = checkedSet.has(item)
      ? checkedItems.filter((checkedItem) => checkedItem !== item)
      : [...checkedItems, item]

    setCheckedItems(nextItems)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems))
  }

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CheckSquare size={18} className="text-slate-600" />
            <h2 className="font-bold text-slate-800">준비물 체크</h2>
          </div>
          <p className="mt-1 text-xs font-medium text-slate-400">
            {checkedItems.length}/{items.length} 완료
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {items.map((item) => {
          const isChecked = checkedSet.has(item)

          return (
            <button
              key={item}
              type="button"
              onClick={() => toggleItem(item)}
              className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition-colors ${
                isChecked ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  isChecked ? 'bg-white text-slate-800' : 'bg-white text-transparent'
                }`}
              >
                <Check size={13} strokeWidth={3} />
              </span>
              {item}
            </button>
          )
        })}
      </div>
    </section>
  )
}
