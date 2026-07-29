import { Toaster } from 'sonner'
import { CustomersPage } from '@/pages/CustomersPage'

function App() {
  return (
    <>
      <CustomersPage />
      <Toaster
        position="bottom-right"
        richColors
        closeButton
        toastOptions={{
          classNames: {
            toast: 'border border-border bg-background text-foreground shadow-lg',
          },
        }}
      />
    </>
  )
}

export default App
