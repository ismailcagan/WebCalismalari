import React from 'react'
import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import ProductDetails from '../components/ProductDetails'
import Card from '../pages/Card'

export default function RouterConfig() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/productdetails/:id' element={<ProductDetails />} />
            <Route path='/card' element={<Card />} />
        </Routes>
    )
}
