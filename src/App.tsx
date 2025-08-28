import { BrowserRouter, Route, Routes } from "react-router-dom"
import NavigationBar from "./NavigationBar"
import Home from "./Home"
import Signin from "./Signin"
import { useState } from "react";

function App() {
  const [cart, setCart] = useState<number[]>([]);

  return (
    <BrowserRouter>
      <NavigationBar number={cart.length} />
      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} />}></Route>
        <Route path="/Signin" element={<Signin />}>Acceuil</Route>

      </Routes>
    </BrowserRouter>

  )
}


export default App
