import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import styled from "styled-components";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <page>
      <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
    <h1>
      
        This is The Great!!
      </h1>
      </page>
      <page1>
        <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      <h1>
        You are seeing the most renowned person'
      </h1>
      </page1>



    </>
  )
}

export default App