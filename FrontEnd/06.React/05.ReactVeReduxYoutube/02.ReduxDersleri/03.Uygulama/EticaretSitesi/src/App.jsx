import { useState } from 'react'
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Contact from './pages/Contact'
import About from "./pages/About"
//import Product from "../src/components/Product"
import Products from "../src/pages/Products"
import NotFount from './pages/NotFount'
import Header from './components/Header'
import EmployeeAbout from './pages/EmployeeAbout'
import CompanyAbout from './pages/CompanyAbout'
import ProductDetails from './pages/ProductDetails'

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

        <Route path='/productdetails/:id' element={<ProductDetails />} />

        <Route path='*' element={<NotFount />} />
      </Routes>
    </div>
  )
}

export default App
