import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    Container,
    Row,
    Col,
    Card as RSCard,
    CardBody,
    CardImg,
    Button,
    Badge,
    Alert,
} from 'reactstrap';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';
import { addToBasket } from '../redux/slices/basketSlice';

export default function Card() {
    const dispatch = useDispatch();
    const { products = [] } = useSelector((store) => store.basket);

    // Toplam tutar
    const totalPrice = products.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Miktar artır
    const handleIncrease = (item) => {
        dispatch(addToBasket({ ...item, quantity: 1 }));
    };

    // Miktar azalt (1'den az olamaz)
    const handleDecrease = (item) => {
        if (item.quantity > 1) {
            dispatch(addToBasket({ ...item, quantity: -1 }));
        }
    };

    // Ürünü sepetten çıkar (quantity'yi 0 yaparak değil — ayrı bir action gerekir)
    const handleRemove = (item) => {
        // Şimdilik: toplam miktarı -quantity kadar azalt
        dispatch(addToBasket({ ...item, quantity: -item.quantity }));
    };

    // Sepet boşsa
    if (products.length === 0) {
        return (
            <Container className="mt-5 text-center">
                <FaShoppingCart size={60} className="text-muted mb-3" />
                <h3>Sepetiniz boş</h3>
                <p className="text-muted">Ürün eklemek için ürünlere göz atın.</p>
                <Link to="/" className="btn btn-primary">
                    <FaArrowLeft className="me-2" /> Ürünlere Dön
                </Link>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <h2 className="fw-bold mb-4">🛒 Sepetim</h2>

            <Row className="g-3">
                {/* SOL: Ürün listesi */}
                <Col md="8">
                    {products.map((item) => (
                        <RSCard
                            key={item.id}
                            className="shadow-sm border-0 mb-3"
                            style={{ borderRadius: '12px' }}
                        >
                            <CardBody>
                                <Row className="align-items-center g-3">
                                    <Col xs="4" sm="3" className="text-center">
                                        <CardImg
                                            src={item.image}
                                            alt={item.title}
                                            style={{ maxHeight: '100px', objectFit: 'contain' }}
                                        />
                                    </Col>

                                    <Col xs="8" sm="4">
                                        <h6 className="fw-bold mb-1">{item.title}</h6>
                                        <p className="text-muted small mb-0">
                                            {item.price?.toLocaleString('tr-TR')} ₺
                                        </p>
                                    </Col>

                                    <Col xs="6" sm="3">
                                        {/* Miktar kontrol */}
                                        <div
                                            className="d-flex align-items-center border rounded-pill"
                                            style={{ overflow: 'hidden', width: 'fit-content' }}
                                        >
                                            <Button
                                                color="light"
                                                size="sm"
                                                className="border-0 rounded-0 px-2"
                                                onClick={() => handleDecrease(item)}
                                                disabled={item.quantity === 1}
                                            >
                                                <FaMinus />
                                            </Button>

                                            <span className="px-2 fw-bold text-center" style={{ minWidth: '35px' }}>
                                                {item.quantity}
                                            </span>

                                            <Button
                                                color="light"
                                                size="sm"
                                                className="border-0 rounded-0 px-2"
                                                onClick={() => handleIncrease(item)}
                                            >
                                                <FaPlus />
                                            </Button>
                                        </div>
                                    </Col>

                                    <Col xs="6" sm="2" className="text-end">
                                        <Badge
                                            color="primary"
                                            pill
                                            className="mb-2 d-block"
                                            style={{ fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
                                        >
                                            {(item.price * item.quantity)?.toLocaleString('tr-TR')} ₺
                                        </Badge>
                                        <Button
                                            color="danger"
                                            size="sm"
                                            onClick={() => handleRemove(item)}
                                        >
                                            <FaTrash />
                                        </Button>
                                    </Col>
                                </Row>
                            </CardBody>
                        </RSCard>
                    ))}
                </Col>

                {/* SAĞ: Özet */}
                <Col md="4">
                    <RSCard
                        className="shadow-sm border-0"
                        style={{ borderRadius: '12px', position: 'sticky', top: '20px' }}
                    >
                        <CardBody>
                            <h5 className="fw-bold mb-3">Sipariş Özeti</h5>

                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Ürün Sayısı:</span>
                                <span>{products.reduce((acc, item) => acc + item.quantity, 0)}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Kargo:</span>
                                <span className="text-success">Ücretsiz</span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-3">
                                <span className="fw-bold fs-5">Toplam:</span>
                                <span className="fw-bold fs-5 text-primary">
                                    {totalPrice.toLocaleString('tr-TR')} ₺
                                </span>
                            </div>

                            <Button color="success" size="lg" block>
                                <FaShoppingCart className="me-2" /> Siparişi Onayla
                            </Button>
                        </CardBody>
                    </RSCard>
                </Col>
            </Row>
        </Container>
    );
}