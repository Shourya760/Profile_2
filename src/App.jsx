// import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import Header from './assets/components/Header'
import About from './assets/components/About'
import Contact from './assets/components/Contact'
import Home from './assets/components/Home'
import Switch from './assets/components/Switch'
import Textbar from './assets/components/Textbar'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Home />
      <About />
      <Textbar />
      <Contact  />
      {/* <Switch /> */}
      
    </>
  )
}

export default App

