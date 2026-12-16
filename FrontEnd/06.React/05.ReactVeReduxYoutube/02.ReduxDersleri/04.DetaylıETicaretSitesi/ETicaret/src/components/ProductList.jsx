import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { gettAllProducts } from '../redux/slices/productSlice'
import Product from './Product';
import { Row, Col } from 'reactstrap';

export default function ProductList() {

    const dispatch = useDispatch();
    const { products } = useSelector((store) => store.product)
    console.log(products)

    useEffect(() => {
        dispatch(gettAllProducts())
    }, [dispatch])

    return (
        <Row className="g-3">
            {products.map((product) => (
                <Col key={product.id} xs="12" sm="6" md="4" lg="3">
                    <Product product={product} />
                </Col>
            ))}
        </Row>
    )
}
