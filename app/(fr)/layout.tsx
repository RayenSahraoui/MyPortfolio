import type { ReactNode } from 'react'
import { Root } from '@/lib/layout'

export { metadata, viewport } from '@/lib/layout'
export default function Layout({ children }: { children: ReactNode }) {
  return <Root lang="fr">{children}</Root>
}
