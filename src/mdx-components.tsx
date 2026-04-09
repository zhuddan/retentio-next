import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {
  p: (props) => <p className="m-4 last:mb-0" {...props} />,
}

export function useMDXComponents(): MDXComponents {
  return components
}
