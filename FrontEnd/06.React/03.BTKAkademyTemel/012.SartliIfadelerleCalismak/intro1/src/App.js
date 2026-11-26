import React, { Component } from 'react';
import CategoryList from './CategoryList';
import Navi from './Navi'
import ProductList from './ProductList';
import { Container, Row, Col } from "reactstrap";

export default class App extends Component {

  state = { currentCategory: "", products: [] }

  changeCategory = (category) => {
    this.setState({ currentCategory: category.categoryName });

    this.getProducts(category.id)
  };

  getProducts = (categoryId) => {

    let url = "http://localhost:3000/products";
    if (categoryId) {
      url += "?categoryId=" + categoryId
    }

    fetch(url)
      .then(response => response.json())
      .then(data => this.setState({ products: data }))
  }

  componentDidMount() {
    this.getProducts()
  }

  render() {
    let productInfo = { title: "Product List" }
    let categoryInfo = { title: "Category List" }
    return (

      <div className="App">
        <Container>
          <Row>
            <Navi />
          </Row>
          <Row>
            <Col xs="3">
              <CategoryList
                currentCategory={this.state.currentCategory}
                changeCategory={this.changeCategory}
                ınfo={categoryInfo} />
            </Col>
            <Col xs="9">
              <ProductList
                products={this.state.products}
                currentCategory={this.state.currentCategory}
                ınfo={productInfo} />
            </Col>
          </Row>
        </Container>
      </div>

    );
  }
}

//export default App;
/*
function App() {
  let productInfo = { title: "Product List" }
  let categoryInfo = { title: "Category List" }
  return (
    <div className="App">
      <Container>
        <Row>
          <Navi />
        </Row>
        <Row>
          <Col xs="3">
            <CategoryList ınfo={categoryInfo} />
          </Col>
          <Col xs="9">
            <ProductList ınfo={productInfo} />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
*/