import { ProductForm } from './components/ProductForm'
import { Toaster } from "@/components/ui/sonner"

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <ProductForm />
      <Toaster />
    </div>
  )
}

export default App
