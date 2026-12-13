import { useState } from 'react'
import { Button, Container, Row, Col } from "reactstrap"
import { useSelector, useDispatch } from 'react-redux'
import { increment,decrement } from './redux/counterSlice';

function App() {
  const dispatch = useDispatch();

  const { value } = useSelector((store) => store.counter)

  return (
    <div>
      <Container style={{ display: "flex" }}>
        <div>
          <Row style={{ textAlign: "center" }}>
            <div>{value}</div>
          </Row>

          <Row>
            <Col><Button onClick={() => dispatch(increment())}>Artır</Button></Col>
            <Col><Button onClick={() => dispatch(decrement())}>Azalt</Button></Col>
          </Row>
        </div>
      </Container>
    </div>
  )
}

export default App
