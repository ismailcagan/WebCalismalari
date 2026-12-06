import { useState } from 'react'
import Product from './components/Product'

function App() {

  function CategoryList(){
    const categories = [
      "Category_1",
      "Category_2"
    ]
    return categories
  }
  const getCategory = CategoryList()

  function ProductList() {
    let productList = [
      {
        Productname: "Ürün_1",
        price: "1",
        Category : getCategory[0],
        Active : true
      },
      {
        Productname: "Ürün_2",
        price: "2",
        Category : getCategory[1],
        Active : false
      },
      {
        Productname: "Ürün_3",
        price: "3",
        Category : getCategory[0],
        Active : true
      },
    ]
    return productList
  }
  const getProductList = ProductList()


  return (
    <div>
      <Product ProductList={getProductList} />
    </div>
  )
}


export default App
