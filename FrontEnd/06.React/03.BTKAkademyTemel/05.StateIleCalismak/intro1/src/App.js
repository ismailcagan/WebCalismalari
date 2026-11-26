import CategoryList from './CategoryList';
import Navi from './Navi'
import ProductList from './ProductList';
import { Container, Row, Col } from "reactstrap";

function App() {
  let productInfo = {title:"Product List"}
  let categoryInfo = {title:"Category List"}
  return (
    <div className="App">
      <Container>
        <Row>
          <Navi />
        </Row>
        <Row>
          <Col xs="3">
            <CategoryList ınfo={categoryInfo}/>
          </Col>
          <Col xs="9">
            <ProductList ınfo={productInfo}/>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
