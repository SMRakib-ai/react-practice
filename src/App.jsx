import Home from './pages/Home'
import About from './pages/About'
import Course from './pages/Course'
import Deals from './pages/Deals'
import Success from './pages/Success'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'
function App() {
  return (
    <>
    <Navbar/>
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/course" element={<Course />} />
      <Route path="/deals" element ={<Deals/>} />
      <Route path="/success" element={<Success/>}/>
      <Route path="/register" element={<Register/>}/>
      

    </Routes>
    <Footer/>
    </>
  )
}

export default App