import React, { useState } from 'react'
import Menu from './Menu'
import SearchBox from './SearchBox'
import UserActions from './UserActions'

function Header({ cartCount }) {
  return (
    <header className="header-main">
      <div className="top-bar">
        <div className="top-container">
          <div className="brand">
            <img 
              src="https://media.istockphoto.com/id/1020698188/vector/transport-logistic-icon-arrow-for-express-delivery-or-courier-logistics-shipping-and.jpg?s=1024x1024&w=is&k=20&c=hY4TYoUljwC9A0vlMtiV7ixYRmQjFfjhbp5aLhUdvCo=" 
              alt="Logotipo"
            />
            <h2>COLOMBIA EXPRESS</h2>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="nav-container">
          <Menu />
          <SearchBox />
          <UserActions cartCount={cartCount} />
        </div>
      </nav>
    </header>
  )
}

export default Header
