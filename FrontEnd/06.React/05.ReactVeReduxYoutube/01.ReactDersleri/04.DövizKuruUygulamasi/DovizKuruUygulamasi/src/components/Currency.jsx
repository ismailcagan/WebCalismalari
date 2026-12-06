import { useState } from 'react';
import { Input, Card, CardBody, Row, Col, Label, Button, Alert } from 'reactstrap';
import axios from "axios";

// https://app.freecurrencyapi.com/dashboard --> APi için bu siteden yararlanıldı

let BASE_URL = "https://api.freecurrencyapi.com/v1/latest"
let API_KEY = "fca_live_5ssEOydKNk5cWRNMQ421ytHkPCloA2mbPrLMPV3B"


export default function Currency() {

    const [loading, setLoading] = useState(false);

    const [amount, setAmount] = useState(1)
    const [fromCurrency, setFromCurrency] = useState("USD")
    const [toCurrent, setToCurrent] = useState("TRY")
    const [result, setResult] = useState(0)

    const Exchange = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`);
            const result = (response.data.data[toCurrent] * amount).toFixed(2);
            setResult(result);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
        /*
        //alert(amount)
        //alert(fromCurrency)
        //alert(toCurrent)
        //alert(result)
        const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`)
        //console.log(response.data.data[toCurrent])
        const result = (response.data.data[toCurrent] * amount).toFixed(2)
        setResult(result)
        */
    }

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: '100vh' }}
        >
            <Card
                className="shadow"
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: 'none',
                    borderRadius: '16px',
                }}
            >
                <CardBody className="p-4">
                    <h4 className="text-center mb-4">💱 İSMAİL'in Döviz Çevirici</h4>

                    <Label>Miktar</Label>
                    <Input
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}

                        type="number" placeholder="100" className="mb-3" />

                    <Row className="g-2 mb-3">
                        <Col xs="6">
                            <Label>Kaynak</Label>
                            <Input
                                value={fromCurrency}
                                onChange={(e) => setFromCurrency(Number(e.target.value))}
                                type="select">
                                <option value="USD">USD</option>
                                <option value="TRY">TRY</option>
                                <option value="EUR">EUR</option>

                            </Input>
                        </Col>
                        <Col xs="6">
                            <Label>Hedef</Label>
                            <Input
                                onChange={(e) => setToCurrent(e.target.value)}
                                type="select" >
                                <option value="TRY">TRY</option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                            </Input>
                        </Col>
                    </Row>

                    <Button
                        onClick={Exchange}
                        color="primary"
                        block
                        className="mb-3"
                        style={{ cursor: 'pointer' }}
                        disabled={loading}
                    >
                        {loading ? 'Çevriliyor...' : 'Çevir'}
                        {/* Çevir */}
                    </Button>

                    <Label>Sonuç</Label>
                    <Input
                        value={result}
                        onChange={(e) => setResult(e.target.value)}

                        type="text"
                        readOnly
                        className="bg-light fw-bold text-center"
                        style={{ fontSize: '1.25rem' }}
                        placeholder="Sonuç burada görünecek"
                    />
                </CardBody>
            </Card>
        </div>
    );
}