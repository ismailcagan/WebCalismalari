import React from 'react'
import { Container, Label, Input, FormGroup,Card,CardBody,CardTitle,Button } from "reactstrap"

export default function Login() {
    return (
        <div>
            <Container className="d-flex justify-content-center align-items-center vh-100">
                <Card style={{ width: '100%', maxWidth: '400px' }} className="shadow p-3">
                    <CardBody>
                        <CardTitle tag="h4" className="text-center mb-4">
                            Giriş Yap
                        </CardTitle>
                        <form>
                            <FormGroup>
                                <Label for="exampleEmail">Email</Label>
                                <Input
                                    id="exampleEmail"
                                    name="email"
                                    placeholder="ornek@email.com"
                                    type="email"
                                />
                            </FormGroup>

                            <FormGroup>
                                <Label for="examplePassword">Şifre</Label>
                                <Input
                                    id="examplePassword"
                                    name="password"
                                    placeholder="Şifrenizi girin"
                                    type="password"
                                />
                            </FormGroup>

                            <Button color="primary" block className="mt-4">
                                Giriş Yap
                            </Button>
                        </form>
                    </CardBody>
                </Card>
            </Container>
        </div>
    )
}
