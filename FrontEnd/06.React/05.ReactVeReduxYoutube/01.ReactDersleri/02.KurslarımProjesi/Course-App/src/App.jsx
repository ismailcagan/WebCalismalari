import { useState } from 'react'
import {Container} from "reactstrap";
import Navi from "./components/Navi"
import Courses from './components/Courses';
import Data from '../src/components/Data'

function App() {

  return (
    <div>
      <Navi/>
        <Container>
          <Courses Data = {Data}/>
        </Container>
    </div>
  )
}

export default App
