import { useState } from 'react'
import { Container } from "reactstrap"
import Header from './components/Header'
import RouterConfig from './config/RouterConfig'

function App() {

  return (
    <>
      <Container>
        <Header />
        <RouterConfig />
      </Container>
    </>
  )
}

export default App
