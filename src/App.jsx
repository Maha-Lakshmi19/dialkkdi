import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './pages/Footer'
import Another from './pages/Another'
import Dont from './pages/dont'

function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      {/* <Route path="/" element={<Footer/>} /> */}
      {/* <Route path="/" element={<Another/>} /> */}
      <Route path="/" element={<Dont/>} />

      
      
    </Routes>
    </BrowserRouter>
    
    
    </>
  )
}

export default App
