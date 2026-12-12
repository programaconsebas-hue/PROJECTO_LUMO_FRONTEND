import SearchForm from "./SearchForm";


function Hero() {
  return (
    <section className="hero">
      <div className="hero-shade" />
      <div className="container hero-content">
        <h1>
          Encuentra parqueadero
          <br />
          seguro y a mitad de precio
        </h1>
        <p>
          Reserva parqueaderos privados en Bogotá, Medellín, Cali y más por
          <br className="desktop-only" /> horas, días o meses directamente con sus propietarios.
        </p>
        <SearchForm />
      </div>
    </section>
  );
}

export default Hero;