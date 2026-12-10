import Icon from "./Icon";

const advantages = [
  {
    icon: "clock",
    title: "Ahorra Tiempo y Dinero",
    text: "Encuentra tarifas hasta un 50% más baratas que los parqueaderos públicos tradicionales. Reserva con antelación y olvídate de dar vueltas buscando un lugar.",
    tone: "blue",
  },
  {
    icon: "wallet",
    title: "Gana Dinero Extra",
    text: "¿Tienes un garaje o espacio de parqueo vacío durante el día? Regístralo gratis en nuestra plataforma y empieza a generar ingresos pasivos de inmediato.",
    tone: "yellow",
  },
  {
    icon: "shield",
    title: "Seguro y Confiable",
    text: "Todos los usuarios y espacios pasan por un proceso riguroso de verificación. Contamos con soporte 24/7 y cobertura de seguro para tu total tranquilidad.",
    tone: "green",
  },
];

function WhyChooseUs() {
  return (
    <section className="section why-section">
      <div className="container">
        <div className="section-heading">
          <h2>¿Por qué elegir LUMO?</h2>
          <p>Hacemos que parquear en las ciudades colombianas sea fácil, seguro y económico.</p>
        </div>
        <div className="advantage-grid">
          {advantages.map((item) => (
            <article className="advantage-card" key={item.title}>
              <span className={`feature-icon ${item.tone}`}>
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;