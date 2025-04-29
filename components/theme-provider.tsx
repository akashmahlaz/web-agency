'use client'

import { ThemeProvider as NextThemeProvider } from 'next-themes'
import { useThemeStore } from '@/lib/store/theme-store'
import { useEffect } from 'react'

export function ThemeProvider({ 
  children, 
  ...props 
}: { 
  children: React.ReactNode 
  [key: string]: any 
}) {
  const { theme } = useThemeStore()

  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme={theme}
      enableSystem
      {...props}
    >
      {children}
    </NextThemeProvider>
  )
}