import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import { useEffect } from 'react'

export function ThemeToggle() {
  const theme = useCustomerStore((s) => s.theme)
  const toggleTheme = useCustomerStore((s) => s.toggleTheme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </Button>
  )
}
