import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import GetElements from './components/ManageElements'
import Create from './components/Create'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GetElements />} />
        <Route path="/create" element={<Create />} />
      </Routes>
    </Router>
  )
}

export default App
