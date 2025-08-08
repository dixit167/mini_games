

import React from 'react'
import { useNavigate } from 'react-router-dom'


export default function Home() {
  const navigate = useNavigate()

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-dark text-light p-4 position-relative"
      style={{
        fontFamily: "'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont",
      }}
    >
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold" style={{ letterSpacing: 1 }}>
          Play the Game or Use Your Tools
        </h1>
        <p className="lead mt-2" style={{ maxWidth: 600 }}>
          Dive into memory training or generate a QR code—styled, animated, and fast.
        </p>
      </div>

      <div className="d-flex justify-content-center gap-2 flex-column flex-sm-row flex-wrap">
        <div > <button className="btn1" onClick={() => navigate('memorygame')}>Memory Flash Game</button></div>
        <div > <button className="btn1" onClick={() => navigate('qrcodegenerator')}>Generate QR Code</button></div>
        <div > <button className="btn1" onClick={() => navigate('fruitgame')}>Fruit Game</button></div>
        <div > <button className="btn1" onClick={() => navigate('qrcodegenerator')}>Generate QR Code</button></div>


      </div>



    </div>
  )
}
