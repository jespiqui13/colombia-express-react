# COLOMBIA EXPRESS - React

Tienda en línea moderna construida con React y Vite.

## 🚀 Características

- **Interfaz moderna** con componentes React reutilizables
- **Menú desplegable** con categorías de productos
- **Buscador** integrado
- **Carrito de compras** con contador
- **Sistema de favoritos**
- **Slider/Banner** automático
- **Diseño responsivo** para dispositivos móviles

## 📋 Requisitos

- Node.js 16+ 
- npm o yarn

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar la construcción
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Header.jsx          # Encabezado principal
│   ├── Menu.jsx            # Menú desplegable
│   ├── SearchBox.jsx       # Buscador
│   ├── UserActions.jsx     # Acciones del usuario
│   ├── Banner.jsx          # Slider de imágenes
│   ├── ProductosDestacados.jsx  # Sección de productos
│   └── ProductCard.jsx     # Tarjeta de producto
├── App.jsx                 # Componente principal
├── App.css                 # Estilos de App
├── index.css               # Estilos globales
└── main.jsx                # Punto de entrada
public/
├── index.html              # HTML principal
└── img/                    # Imágenes
```

## 🎨 Componentes

### Header
Componente principal que incluye:
- Logo y título de la marca
- Menú de categorías
- Buscador
- Acciones del usuario (login, cuenta, favoritos, carrito)

### Menu
Menú desplegable con categorías y subcategorías

### SearchBox
Buscador de productos

### UserActions
Sección de acciones del usuario con carrito de compras

### Banner
Slider automático de imágenes promocionales

### ProductosDestacados
Grid de productos con tarjetas

### ProductCard
Tarjeta individual de producto con opciones de compra y favoritos

## 🔧 Personalización

### Agregar productos
Edita el array `productos` en `src/components/ProductosDestacados.jsx`

### Cambiar colores
Modifica las variables CSS en `src/index.css`

### Agregar menú items
Actualiza el array `menuItems` en `src/components/Menu.jsx`

## 🚀 Despliegue

Para construir para producción:

```bash
npm run build
```

Los archivos de compilación estarán en la carpeta `dist/`

## 📝 Notas

- Las imágenes se cargan desde URLs externas como placeholders
- Reemplaza las URLs con tus propias imágenes
- Puedes conectar una API para productos reales
- Implementa la lógica de autenticación en `UserActions`

## 📄 Licencia

Este proyecto es de código abierto.
