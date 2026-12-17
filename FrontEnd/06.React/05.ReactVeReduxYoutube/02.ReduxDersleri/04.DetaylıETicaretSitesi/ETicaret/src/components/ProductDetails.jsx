import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    CardImg,
    Badge,
    Button,
    Alert,
} from 'reactstrap';
import { FaArrowLeft, FaShoppingCart, FaStar, FaMinus, FaPlus } from 'react-icons/fa';
import { setSelectedProduct } from '../redux/slices/productSlice';
import { addToBasket } from '../redux/slices/basketSlice';

export default function ProductDetails() {
    const { id } = useParams();
    const { products, selectedProduct } = useSelector((store) => store.product);
    const dispatch = useDispatch();

    const [quantity, setQuantity] = useState(1);   // ← MİKTAR STATE

    useEffect(() => {
        getProductGetById();
    }, [products]);

    const getProductGetById = () => {
        products &&
            products.map((product) => {
                if (product.id == id) {
                    dispatch(setSelectedProduct(product));
                }
            });
    };

    if (!selectedProduct) {
        return (
            <Container className="mt-5">
                <Alert color="info">Yükleniyor...</Alert>
            </Container>
        );
    }

    const { title, price, image, description, category, rating } = selectedProduct;

    const handleIncrease = () => setQuantity((q) => q + 1);
    const handleDecrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

    const addBasket = () => {
        const payload = {
            id,
            price,
            image,
            title,
            description,
            quantity
        }
        dispatch(addToBasket(payload))
    }

    return (
        <Container className="mt-4">
            <Link to="/" className="btn btn-outline-secondary mb-3">
                <FaArrowLeft className="me-2" /> Ürünlere Dön
            </Link>

            <Card
                className="shadow-sm border-0"
                style={{ borderRadius: '16px', overflow: 'hidden' }}
            >
                <Row className="g-0">
                    <Col
                        md="5"
                        className="d-flex align-items-center justify-content-center p-4"
                        style={{ backgroundColor: '#f8f9fa' }}
                    >
                        <CardImg
                            src={image}
                            alt={title}
                            style={{ maxHeight: '400px', objectFit: 'contain' }}
                        />
                    </Col>

                    <Col md="7">
                        <CardBody className="p-4 d-flex flex-column h-100">
                            {category && (
                                <Badge color="info" pill className="mb-2 align-self-start">
                                    {category}
                                </Badge>
                            )}

                            <h2 className="fw-bold mb-3">{title}</h2>

                            {rating && (
                                <div className="mb-3 text-warning">
                                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                                    <span className="text-muted small ms-2">
                                        ({rating.rate}) — {rating.count} değerlendirme
                                    </span>
                                </div>
                            )}

                            <p className="text-muted">{description}</p>

                            <div className="mt-auto">
                                {/* FİYAT */}
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <Badge
                                        color="primary"
                                        pill
                                        style={{ fontSize: '1.5rem', padding: '0.75rem 1.25rem' }}
                                    >
                                        {price?.toLocaleString('tr-TR')} ₺
                                    </Badge>
                                </div>

                                {/* MİKTAR KONTROLÜ */}
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <span className="fw-semibold">Miktar:</span>

                                    <div
                                        className="d-flex align-items-center border rounded-pill"
                                        style={{ overflow: 'hidden' }}
                                    >
                                        <Button
                                            color="light"
                                            onClick={handleDecrease}
                                            disabled={quantity === 1}
                                            className="border-0 rounded-0 px-3"
                                        >
                                            <FaMinus />
                                        </Button>

                                        <span
                                            className="px-3 fw-bold text-center"
                                            style={{ minWidth: '50px' }}
                                        >
                                            {quantity}
                                        </span>

                                        <Button
                                            color="light"
                                            onClick={handleIncrease}
                                            className="border-0 rounded-0 px-3"
                                        >
                                            <FaPlus />
                                        </Button>
                                    </div>

                                    <span className="text-muted small">
                                        Toplam: {(price * quantity)?.toLocaleString('tr-TR')} ₺
                                    </span>
                                </div>

                                {/* SEPETE EKLE */}
                                <Button color="success" size="lg" block
                                    onClick={addBasket}
                                >
                                    <FaShoppingCart className="me-2" /> Sepete Ekle ({quantity})
                                </Button>
                            </div>
                        </CardBody>
                    </Col>
                </Row>
            </Card>
        </Container>
    );
}

// import React, { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { useParams } from 'react-router-dom'
// import { setSelectedProduct } from '../redux/slices/productSlice'

// export default function ProductDetails() {
//     const { id } = useParams()
//     const { products, selectedProduct } = useSelector((store) => store.product)

//     const { title, price, image, description } = selectedProduct;

//     const dispatch = useDispatch();

//     useEffect(() => {
//         getProductGetById()
//     }, [])

//     const getProductGetById = () => {
//         products && products.map((product) => {
//             if (product.id == id) {
//                 dispatch(setSelectedProduct(product))
//             }
//         })
//     }
//     return (
//         <div>
//             Prodcut details {selectedProduct.title}
//         </div>
//     )
// }
