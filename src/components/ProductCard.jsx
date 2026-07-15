import React from 'react'

function ProductCard({ producto, onAddToCart, onToggleFavorito, isFavorito }) {
  return (
    <div className="producto-card">
      <img
        className="producto-imagen"
        src={producto.imagen}
        alt={producto.nombre}
      />

      <div className="producto-info">
        <h3 className="producto-nombre">{producto.nombre}</h3>

        <p className="producto-precio">
          ${producto.precio.toFixed(2)}
        </p>
      </div>

      <div className="producto-botones">
        <button
          className="btn-carrito"
          onClick={onAddToCart}
        >
          Agregar al carrito
        </button>
        <button
          type="button"
          className="btn-favorito"
          onClick={onToggleFavorito}
        >
          {isFavorito ? 'Favorito' : '❤'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
