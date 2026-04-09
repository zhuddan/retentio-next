'use client'
import { useEffect } from 'react'

export default function AnchorScroll() {
  useEffect(() => {
    // 获取 URL 中的 hash，例如 "#add-facts"
    const hash = window.location.hash

    if (hash) {
      // 使用 setTimeout 是核心关键！
      // 它能确保 React 已经完成了水合，并且 MDX 内容（特别是长文本）已经渲染在页面上
      const timer = setTimeout(() => {
        // 去掉 '#' 号获取真实的 id
        const id = hash.replace('#', '')
        const element = document.getElementById(id)

        if (element) {
          // 精准滚动到该元素
          element.scrollIntoView({ behavior: 'instant' })
        }
      }, 0) // 150ms 通常足够让布局稳定，如果页面图片极多，可以适当调大

      return () => clearTimeout(timer)
    }
  }, [])

  return null
}
