import './index.css'
import { ThemeProvider, LanguageProvider } from './contexts'
import OSApp from './os/OSApp'

// Les balises SEO (title, description, Open Graph) sont dans index.html.

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <OSApp />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
