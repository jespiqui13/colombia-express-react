import React from 'react'
import ProductCard from './ProductCard'

function ProductosDestacados({ onAddToCart, onToggleFavorito, favoritos }) {
  // Datos de ejemplo de productos
  const productos = [
    {
      id: 1,
      nombre: 'Smartphone Samsung Galaxy',
      precio: 599.99,
      imagen: '/img/imagen1.jpg'
    },
    {
      id: 2,
      nombre: 'Laptop Dell XPS',
      precio: 1299.99,
      imagen: '/img/imagen2.jpg'
    },
    {
      id: 3,
      nombre: 'Auriculares Sony WH-1000',
      precio: 349.99,
      imagen: '/img/imagen3.jpg'
    },
    {
      id: 4,
      nombre: 'Reloj Inteligente Apple',
      precio: 399.99,
      imagen: '/img/imagen4.jpg'
    },
    {
      id: 5,
      nombre: 'Tablet iPad Pro',
      precio: 1099.99,
      imagen: '/img/imagen5.jpg'
    },
    {
      id: 6,
      nombre: 'Cámara Canon EOS',
      precio: 899.99,
      imagen: '/img/imagen6.jpg'
    },
    {
      id: 7,
      nombre: 'Monitor LG 4K',
      precio: 549.99,
      imagen: '/img/imagen7.jpg'
    },
    {
      id: 8,
      nombre: 'Teclado Mecánico RGB',
      precio: 149.99,
      imagen: '/img/imagen8.jpg'
    }
  ]

  return (
    <section className="productos">
      <h2>Productos Destacados</h2>

      <div className="productos-grid">
        {productos.map(producto => (
          <ProductCard
            key={producto.id}
            producto={producto}
            onAddToCart={() => onAddToCart()}
            onToggleFavorito={() => onToggleFavorito(producto.id)}
            isFavorito={favoritos.has(producto.id)}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductosDestacados
