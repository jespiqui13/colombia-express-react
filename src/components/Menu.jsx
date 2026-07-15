import React, { useState } from 'react'

function Menu() {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredMenu, setHoveredMenu] = useState(null)

  const menuItems = [
    {
      id: 1,
      label: 'Salud',
      items: ['Medicamentos', 'Productos Dermatologicos', 'Productos de belleza']
    },
    {
      id: 2,
      label: 'Niños y Juguetes',
      items: ['Juguetes Educativos', 'Ropa Infantil', 'Accesorios para Bebés']
    },
    {
      id: 3,
      label: 'Hogar',
      items: ['Muebles', 'Utensilios de Cocina', 'Electrodomésticos']
    },
    {
      id: 4,
      label: 'Celulares y Accesorios',
      items: ['Teléfonos', 'Cargadores', 'Protectores']
    },
    {
      id: 5,
      label: 'Decoración e Iluminación',
      items: ['Lámparas', 'Cuadros', 'Adornos']
    },
    {
      id: 6,
      label: 'Tenis y Zapatos',
      items: ['Tenis Deportivos', 'Zapatos Casuales', 'Botas']
    },
    {
      id: 7,
      label: 'Accesorios de Moda',
      items: ['Bolsos', 'Cinturones', 'Accesorios']
    }
  ]

  return (
    <div className="menu-item tiene-desplegable"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => { 
        setIsOpen(false)
        setHoveredMenu(null)
      }}
    >
      <div className="menu-trigger">
        <span className="material-symbols-outlined">menu</span>
        <span className="texto-menu">Menú</span>
      </div>

      {isOpen && (
        <ul className="sub-menu active">
          {menuItems.map(menu => (
            <li 
              key={menu.id} 
              className="tiene-sub-desplegable"
              onMouseEnter={() => setHoveredMenu(menu.id)}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <a href="#">
                {menu.label}
                <span className="material-symbols-outlined icono-flecha">chevron_right</span>
              </a>
              
              {hoveredMenu === menu.id && (
                <ul className="menu-nivel-2">
                  {menu.items.map((item, idx) => (
                    <li key={idx}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Menu
