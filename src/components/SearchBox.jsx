import React, { useState } from 'react'

function SearchBox() {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Buscando:', searchTerm)
    // Aquí puedes agregar la lógica de búsqueda
  }

  return (
    <form className="search-box" onSubmit={handleSearch}>
      <input 
        type="text" 
        placeholder="¿Qué estás buscando?"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button type="submit" className="search-btn">
        <span className="material-symbols-outlined">search</span>
      </button>
    </form>
  )
}

export default SearchBox
