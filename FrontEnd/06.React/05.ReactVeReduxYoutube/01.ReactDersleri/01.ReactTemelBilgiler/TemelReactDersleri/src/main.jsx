import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import { Container,Row } from 'reactstrap'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Container>
      <Row>
        <App />
      </Row>

    </Container>
  </StrictMode>,
)
