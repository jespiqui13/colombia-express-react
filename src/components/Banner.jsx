import React, { useState, useEffect } from 'react'

function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    '/img/imagen5.jpg',
    '/img/imagen6.jpg',
    '/img/imagen7.jpg',
    '/img/imagen8.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section>
      <div className="slider">
        <div className="slides" style={{
          transform: `translateX(-${currentSlide * 100}%)`,
          transition: 'transform 0.5s ease-in-out'
        }}>
          {slides.map((slide, idx) => (
            <img 
              key={idx} 
              src={slide} 
              alt={`Slide ${idx + 1}`}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/1200x300?text=Imagen+' + (idx + 1)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Banner
