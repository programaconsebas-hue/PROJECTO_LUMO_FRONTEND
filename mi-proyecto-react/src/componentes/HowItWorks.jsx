const steps = [
  {
    title: "Busca tu zona",
    text: "Ingresa la dirección o ciudad de destino, selecciona las horas o días requeridos y visualiza opciones cercanas.",
  },
  {
    title: "Reserva y paga",
    text: "Selecciona el espacio perfecto (cubierto, con vigilancia, etc.), reserva de forma segura por la app con PSE, tarjeta o efectivo.",
  },
  {
    title: "¡Parquea seguro!",
    text: "Sigue las instrucciones del propietario para acceder al parqueadero. Tu coche estará seguro mientras haces lo tuyo.",
  },
];

function HowItWorks() {
  return (
    <section className="section steps-section" id="como-funciona">
      <div className="container">
        <div className="section-heading">
          <h2>Cómo Funciona en 3 Pasos</h2>
          <p>Tanto si buscas un sitio para parquear como si ofreces uno.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step" key={step.title}>
              <span className="step-number">{index + 1}</span>
              <h3>{index + 1}. {step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default HowItWorks;