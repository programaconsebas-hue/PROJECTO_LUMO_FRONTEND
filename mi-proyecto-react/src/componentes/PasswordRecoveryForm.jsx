import { useState } from "react";

function PasswordRecoveryForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Te enviaremos las instrucciones de recuperación cuando conectes el servicio de autenticación.");
  }

  return (
    <div className="register-card recovery-card">
      <a className="recovery-back" href="/iniciar-sesion">
        <span aria-hidden="true">←</span>
        Volver al Login
      </a>

      <h1>¿Olvidaste tu contraseña?</h1>
      <p className="register-subtitle recovery-subtitle">
        No te preocupes. Ingresa tu correo electrónico registrado y te enviaremos las instrucciones de restablecimiento.
      </p>

      <form className="register-form recovery-form" onSubmit={handleSubmit}>
        <label>
          Correo Electrónico
          <input name="email" type="email" placeholder="ingresa@tu-correo.com" required />
        </label>
        <button className="register-submit recovery-submit" type="submit">
          Enviar Enlace de Recuperación
        </button>
      </form>

      {message && <p className="register-message" role="status">{message}</p>}

      <div className="recovery-help">
        <strong>¿No te llega el correo?</strong>
        <p>
          Revisa la carpeta de Spam o Correo no deseado. Si sigues con problemas, ponte en contacto con nuestro{" "}
          <a href="/#Footer">Soporte Técnico.</a>
        </p>
      </div>
    </div>
  );
}

export default PasswordRecoveryForm;