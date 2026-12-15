import { Row, Col } from 'reactstrap';
import Product from '../components/Product';

import { products } from "../data/productsData"

export default function Products() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Ürünlerimiz</h1>

      <Row className="g-3">
        {products.map((product) => (
          <Col key={product.id} xs="12" sm="6" md="4" lg="3">
            <Product product={product} />
          </Col>
        ))}
      </Row>
    </div>
  );
}