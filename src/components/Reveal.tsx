import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'li'
}

export function Reveal({ children, className, as: Tag = 'div' }: RevealProps) {
  return <Tag className={cn(className)}>{children}</Tag>
}
