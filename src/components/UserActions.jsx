import React, { useState } from 'react'

function UserActions({ cartCount }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  return (
    <div className="user-actions">
      <div 
        className="action-item tiene-desplegable"
        onMouseEnter={() => setIsLoginOpen(true)}
        onMouseLeave={() => setIsLoginOpen(false)}
      >
        <div className="user-trigger">
          <span className="label">Hola,</span>
          <span className="value">Inicia sesión ▼</span>
        </div>
        
        {isLoginOpen && (
          <ul className="sub-menu active">
            <li><a href="#">Iniciar sesión</a></li>
            <li><a href="#">Registrarse</a></li>
          </ul>
        )}
      </div>

      <div className="action-item">
        <span className="label">Mi</span>
        <span className="value">cuenta</span>
      </div>

      <div className="icon-item">
        <span className="material-symbols-outlined">favorite</span>
      </div>

      <div className="icon-item cart">
        <span className="material-symbols-outlined">shopping_cart</span>
        <span className="cart-count">{cartCount}</span>
      </div>
    </div>
  )
}

export default UserActions
