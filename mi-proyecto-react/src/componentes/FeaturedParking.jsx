import { useState } from "react";

const parkingSpots = [
  {
    image: ("../src/assets/parking-garage.jpg"),
    tag: "CUBIERTO",
    title: "Garaje Privado Edificio Unicentro",
    address: "Calle 122 #15a-45, Bogotá",
    price: "$4.500",
    unit: "/ hora",
    rating: "4.9",
    reviews: "12 reseñas",
  },
  {
    image: ("../src/assets/parking-building.jpg"),
    tag: "DESCUBIERTO",
    title: "Parqueo Seguro Poblado",
    address: "Carrera 35 #7-12, Medellín",
    price: "$3.000",
    unit: "/ hora",
    rating: "4.8",
    reviews: "34 reseñas",
  },
  {
    image: ("../src/assets/parking-indoor.jpg"),
    tag: "CUBIERTO + 24H",
    title: "Garaje Subterráneo Torres de Cali",
    address: "Avenida de las Américas, Cali",
    price: "$220.000",
    unit: "/ mes",
    rating: "5.0",
    reviews: "5 reseñas",
  },
];

function FeaturedParking() {
  const [carouselDirection, setCarouselDirection] = useState(0);

  return (
    <section className="section featured-section" id="destacados">
      <div className="container">
        <div className="featured-top">
          <div>
            <h2>Parqueaderos Destacados</h2>
            <p>Los espacios mejor calificados por nuestra comunidad de conductores.</p>
          </div>
          <div className="carousel-controls" aria-label="Controles del carrusel">
            <button aria-label="Anterior" onClick={() => setCarouselDirection(-1)}>‹</button>
            <button aria-label="Siguiente" className="next" onClick={() => setCarouselDirection(1)}>›</button>
          </div>
        </div>
        <div className={`parking-grid direction-${carouselDirection}`}>
          {parkingSpots.map((spot) => (
            <article className="parking-card" key={spot.title}>
              <img alt={spot.title} src={spot.image} />
              <div className="parking-body">
                <div className="parking-meta">
                  <span className="parking-tag">{spot.tag}</span>
                  <span className="parking-price">{spot.price} <small>{spot.unit}</small></span>
                </div>
                <h3>{spot.title}</h3>
                <p>{spot.address}</p>
                <div className="rating"><span>★</span> {spot.rating} <small>({spot.reviews})</small></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedParking;