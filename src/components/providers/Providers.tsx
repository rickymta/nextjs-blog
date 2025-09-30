'use client'

import { Provider } from 'react-redux'
import { ThemeProvider } from 'next-themes'
import { store } from '@/store'
import { MuiThemeProvider } from './MuiThemeProvider'

interface ProvidersProps {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <MuiThemeProvider>
          {children}
        </MuiThemeProvider>
      </ThemeProvider>
    </Provider>
  )
}