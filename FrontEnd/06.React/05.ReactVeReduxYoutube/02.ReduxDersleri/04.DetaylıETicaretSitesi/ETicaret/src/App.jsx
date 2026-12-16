import { useState } from 'react'
import { Container } from "reactstrap"
import Header from './components/Header'
import RouterConfig from './config/RouterConfig'
import Loading from './components/loading'

function App() {

  return (
    <>
      <Container>
        <Header />
        <RouterConfig />
        <Loading/>
      </Container>
    </>
  )
}

export default App
