import React from "react";

import MemoryFlashGame from '../src/components/MemoryFlashGame'
import QRCodeGenerator from "../src/components/QRCodeGenerator"
// import { Route, Routes } from "react-router-dom";
import { Route,Routes } from "react-router-dom";
import Home from "./Home";
import 'bootstrap/dist/css/bootstrap.min.css'
import './Main.css'
import FruitGame from "./components/FruitGame";

function App() {
  return (
    <div className="App">
      {/* <Game /> */}
      {/* <MemoryFlashGame/> */}
      <Routes>
        <Route path="/memorygame" element={<MemoryFlashGame/>}/>
        <Route path="/qrcodegenerator" element={<QRCodeGenerator/>}/>
        <Route path="/fruitgame" element={<FruitGame/>} />
        <Route path="/" element={<Home/>}/>
      </Routes>
    </div>
  );
}

export default App;