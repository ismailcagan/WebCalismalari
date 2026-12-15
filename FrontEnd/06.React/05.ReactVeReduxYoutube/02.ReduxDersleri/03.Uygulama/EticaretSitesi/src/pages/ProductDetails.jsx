import { useParams, Link } from 'react-router-dom';
import { Card, CardBody, CardTitle, CardText, Badge, Button, Alert } from 'reactstrap';
import { products } from '../data/productsData';

export default function ProductDetails() {
  const { id } = useParams();

  // id'ye göre ürünü bul
  const product = products.find(p => p.id === id);

  // Bulunamazsa
  if (!product) {
    return (
      <div className="container mt-4">
        <Alert color="danger">
          Ürün bulunamadı.
        </Alert>
        <Link to="/products" className="btn btn-primary">
          ← Ürünlere Dön
        </Link>
      </div>
    );
  }

  // Bulunduysa
  return (
    <div className="container mt-4">
      <Link to="/products" className="btn btn-outline-secondary mb-3">
        ← Ürünlere Dön
      </Link>

      <Card className="shadow-sm">
        <CardBody>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <CardTitle tag="h2">{product.name}</CardTitle>
            <Badge color="primary" pill style={{ fontSize: '1rem', padding: '0.5rem 0.75rem' }}>
              {product.price.toLocaleString('tr-TR')} ₺
            </Badge>
          </div>

          <CardText className="text-muted mb-4">
            Ürün No: #{product.id}
          </CardText>

          <Button color="success">
            Sepete Ekle
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}