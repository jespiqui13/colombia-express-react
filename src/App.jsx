import React, { useState } from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import ProductosDestacados from './components/ProductosDestacados'
import './App.css'

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [favoritos, setFavoritos] = useState(new Set())

  const handleAddToCart = () => {
    setCartCount(cartCount + 1)
  }

  const handleToggleFavorito = (id) => {
    const newFavoritos = new Set(favoritos)
    if (newFavoritos.has(id)) {
      newFavoritos.delete(id)
    } else {
      newFavoritos.add(id)
    }
    setFavoritos(newFavoritos)
  }

  return (
    <div className="app">
      <Header cartCount={cartCount} />
      <Banner />
      <ProductosDestacados 
        onAddToCart={handleAddToCart}
        onToggleFavorito={handleToggleFavorito}
        favoritos={favoritos}
      />
    </div>
  )
}

export default App
