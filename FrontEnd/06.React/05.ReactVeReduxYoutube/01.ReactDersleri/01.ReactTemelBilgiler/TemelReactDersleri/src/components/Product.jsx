import { useEffect, useState } from 'react';
import { Row, Col, Card, CardBody, CardTitle, CardText, Badge, Button, ButtonGroup } from 'reactstrap';

function Product(props) {

    const [filter, setFilter] = useState("all")

    const getProduct = props.ProductList.filter(product => {
        if (filter === "active") return product.Active === true;
        if(filter === "inactive") return product.Active === false;
        return true
    })

    useEffect(()=>{
        let baslik;
        if(filter==="all"){
            baslik = `Tüm ürünler (${props.ProductList.length})`
        }
        else if (filter ==="active"){
            baslik = `Aktif Ürünler (${props.ProductList.filter(p=>p.Active).length})`
        }
        else{
            baslik = `Pasif Ürünler (${props.ProductList.filter(p=>!p.Active).length})`
        }
        document.title = baslik;
    },[filter,props.ProductList])

    return (
        <>
            <div className="d-flex justify-content-center mb-3">
                <ButtonGroup>
                    <Button
                        color={filter === "all" ? "primary" : "outline-primary"}
                        onClick={() => setFilter("all")}>
                        Tümü ({props.ProductList.length})

                    </Button>

                    <Button
                        color={filter === "active" ? "success" : "outline-success"}
                        onClick={() => setFilter("active")}>
                        Aktif ({props.ProductList.filter(p => p.Active).length})
                    </Button>

                    <Button
                        color={filter === "inactive" ? "secondary" : "outline-secondary"}
                        onClick={() => setFilter("inactive")}>
                        Pasif ({props.ProductList.filter(p => !p.Active).length})
                    </Button>
                </ButtonGroup>
            </div>

            <Row className="g-3">
                {getProduct.map((product, index) => (
                    <Col key={index} xs="12" sm="6" lg="4">
                        <Card className="h-100 shadow-sm">
                            <CardBody>
                                <CardTitle tag="h5">{product.Productname}</CardTitle>
                                <CardText>Fiyat: {product.price} ₺</CardText>
                                <CardText>
                                    Kategori: <Badge color="info">{product.Category}</Badge>
                                </CardText>
                                <Badge color={product.Active ? 'success' : 'secondary'}>
                                    {product.Active ? 'Aktif' : 'Pasif'}
                                </Badge>
                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>
        </>
    );
}

export default Product;