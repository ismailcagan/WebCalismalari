import { Card, CardBody, CardTitle, CardText, Badge, Button } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

export default function Product({ product }) {
    const { id, name, price } = product;

    const navigate = useNavigate(); // tıklanıldığında bir url yönlendirmek için kullanılır

    return (
        <Card className="h-100 shadow-sm">
            <CardBody className="d-flex flex-column">
                <CardTitle tag="h5" className="mb-3">
                    {name}
                </CardTitle>

                <CardText className="text-muted small mb-3">
                    Ürün No: #{id}
                </CardText>

                <div className="d-flex justify-content-between align-items-center mt-auto">
                    <Badge color="primary" pill style={{ fontSize: '1rem', padding: '0.5rem 0.75rem' }}>
                        {price.toLocaleString('tr-TR')} ₺
                    </Badge>
                    <Button color="success" size="sm"
                        onClick={() => navigate("/productdetails/" + id)}
                    >
                        Detayına Git
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
}