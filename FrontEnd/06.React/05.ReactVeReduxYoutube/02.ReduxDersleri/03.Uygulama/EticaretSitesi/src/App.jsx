import { useState } from 'react'
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Contact from './pages/Contact'
import About from "./pages/About"
import Products from "./pages/Products"
import NotFount from './pages/NotFount'
import Header from './components/Header'
import EmployeeAbout from './pages/EmployeeAbout'
import CompanyAbout from './pages/CompanyAbout'

function App() {

  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />


        <Route path='/about' element={<About />} >
          <Route path='employeeabout' element={<EmployeeAbout />} />
          <Route path='companyabout' element={<CompanyAbout />} />
        </Route>


        <Route path='/contact' element={<Contact />} />
        <Route path='/products' element={<Products />} />
        <Route path='*' element={<NotFount />} />
      </Routes>
    </div>
  )
}

export default App
