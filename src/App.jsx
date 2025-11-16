import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { EditorProvider } from './context/EditorContext'
import { AppRoutes } from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <EditorProvider>
        <AppRoutes />
      </EditorProvider>
    </BrowserRouter>
  )
}

export default App
