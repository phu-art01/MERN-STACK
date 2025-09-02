
import { createRoot } from 'react-dom/client'
import './assets/css/index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './components/context/auth-context'
import InstructorProvider from './components/context/instructor-context'
import StudentProvider from './components/context/student-context'

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
    <AuthProvider>
      <InstructorProvider>
        <StudentProvider>
          <App />
        </StudentProvider>
      </InstructorProvider>
    </AuthProvider>
  </BrowserRouter>
)
