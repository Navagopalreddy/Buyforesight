import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import CompanyDirectory from './components/CompanyDirectory'
import CompanyDetail from './components/CompanyDetail'
import UserDetail from './components/UserDetail'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="container animate-fade-in">
          <Routes>
            <Route path="/" element={<CompanyDirectory />} />
            <Route path="/company/:name" element={<CompanyDetail />} />
            <Route path="/user/:id" element={<UserDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  )
}

export default App
