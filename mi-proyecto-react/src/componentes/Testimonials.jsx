const testimonials = [
  {
    quote: "“Alquilé mi garaje en Bogotá durante las horas de oficina. Es increíble, estoy ganando casi $400.000 COP extras al mes por un espacio que antes estaba vacío. El pago es puntual y la plataforma súper seria.”",
    initials: "CR",
    name: "Claudia Restrepo",
    role: "Propietaria (Bogotá)",
    avatarClass: "avatar-one",
  },
  {
    quote: "“Excelente alternativa para parquear en El Poblado, Medellín. Antes pagaba una fortuna por hora en centros comerciales, ahora reservo mi espacio privado un día antes por mitad de precio. ¡Muy recomendado!”",
    initials: "CO",
    name: "Carlos Mario Ortiz",
    role: "Conductor (Medellín)",
    avatarClass: "avatar-two",
  },
];

function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-heading">
          <h2>Comentarios de nuestra Comunidad</h2>
          <p>Miles de colombianos ya usan LUMO para rentabilizar o encontrar parqueaderos.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial" key={testimonial.name}>
              <div className="stars">★★★★★</div>
              <blockquote>{testimonial.quote}</blockquote>
              <div className="author">
                <span className={`avatar ${testimonial.avatarClass}`}>{testimonial.initials}</span>
                <span>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.role}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;