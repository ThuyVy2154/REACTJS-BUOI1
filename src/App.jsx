import { useState } from 'react'
//import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import BaiTap from './baitap'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BaiTap />
    </>
  )
}

export default App
