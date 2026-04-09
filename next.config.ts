import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  outputFileTracingIncludes: {
    '/guide/*': ['./content/**/*'],
  },
}

const withNextIntl = createNextIntlPlugin({

})

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    // 加入这两个插件，注意顺序
    remarkPlugins: [
      'remark-frontmatter',
      ['remark-mdx-frontmatter'],
    ],
    rehypePlugins: [
      'rehype-slug', // 1. 先生成 ID
      [
        'rehype-autolink-headings', // 2. 再根据 ID 生成锚点链接
        {
          behavior: 'append', // 在标题末尾追加链接 (React 文档也是在末尾)
          properties: {
            className: ['anchor-link'], // 给 <a> 标签加个类名，方便我们写 CSS 样式
            'aria-label': 'Link to section',
          },
          content: {
            type: 'element',
            tagName: 'span',
            properties: { className: ['anchor-icon'] },
            children: [{ type: 'text', value: '#' }], // 显示的符号是 #
          },
        },
      ],
    ],
  },
})



export default withNextIntl(withMDX(nextConfig))
