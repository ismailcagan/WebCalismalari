import { Card, CardBody, CardTitle, CardText, CardImg, Badge, Button } from 'reactstrap';
import { useNavigate } from "react-router-dom"

export default function Product({ product }) {
    const { id, title, price, image, description } = product;

    const navigate = useNavigate()

    return (
        <Card
            className="h-100"
            style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #dee2e6',
                boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                backgroundColor: '#ffffff',
                transition: 'transform 0.2s, box-shadow 0.2s',
            }}
        >
            <CardImg
                top
                src={image}
                alt={title}
                style={{
                    height: '220px',
                    objectFit: 'contain',
                    padding: '1.5rem',
                    backgroundColor: '#f8f9fa',
                }}
            />

            <CardBody className="d-flex flex-column p-4">
                <CardTitle
                    tag="h6"
                    className="mb-2 fw-semibold"
                    style={{ minHeight: '48px', lineHeight: '1.4' }}
                >
                    {title}
                </CardTitle>

                <CardText
                    className="text-muted small mb-3"
                    style={{ fontSize: '0.85rem', lineHeight: '1.5' }}
                >
                    {description.slice(0, 80)}...
                </CardText>

                <div className="d-flex justify-content-between align-items-center mt-auto gap-2">
                    <Badge
                        color="primary"
                        pill
                        style={{ fontSize: '1rem', padding: '0.5rem 0.75rem' }}
                    >
                        {price?.toLocaleString('tr-TR')} ₺
                    </Badge>
                    <Button color="success" size="sm" className="px-3"
                        onClick={() => navigate("/ProductDetails/" + id)}
                    >
                        Detayına Git
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
}