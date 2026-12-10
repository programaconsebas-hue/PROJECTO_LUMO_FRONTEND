import { useState } from "react";
import Icon from "./Icon";

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(true);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!accepted) {
      setMessage("Debes aceptar los términos y la política de privacidad.");
      return;
    }
    setMessage("Tu información está lista. Conecta el servicio de autenticación para crear la cuenta.");
  }

  function handleSocial(provider) {
    setMessage(`El registro con ${provider} estará disponible al conectar la autenticación.`);
  }

  return (
    <div className="register-card">
      <h1>Crear una cuenta</h1>
      <p className="register-subtitle">Únete a la red de parqueaderos compartidos de Colombia.</p>

      <div className="social-register">
        <button type="button" onClick={() => handleSocial("Google")}>
          <Icon name="google" size={20} />
          Registrarse con Google
        </button>
        <button type="button" onClick={() => handleSocial("Apple")}>
          <Icon name="apple" size={20} />
          Registrarse con Apple
        </button>
      </div>

      <div className="register-divider">
        <span>O REGÍSTRATE CON TU EMAIL</span>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        <label>
          Nombre Completo
          <input name="name" placeholder="Ej. Andrés Mendoza" required />
        </label>
        <label>
          Correo Electrónico
          <input name="email" type="email" placeholder="andres@example.com" required />
        </label>
        <label>
          Contraseña
          <span className="password-field">
            <input
              minLength={8}
              name="password"
              placeholder="••••••••••••"
              required
              type={showPassword ? "text" : "password"}
            />
            <button
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
            >
              <Icon name="eye" size={18} />
            </button>
          </span>
        </label>

        <label className="terms-check">
          <input
            checked={accepted}
            type="checkbox"
            onChange={(event) => setAccepted(event.target.checked)}
          />
          <span>
            Acepto los <a href="/terminos">Términos de servicio</a> y la{" "}
            <a href="/privacidad">Política de privacidad</a>.
          </span>
        </label>

        <button className="register-submit" type="submit">Crear Cuenta Gratis</button>
      </form>

      {message && <p className="register-message" role="status">{message}</p>}

      <p className="login-prompt">
        ¿Ya tienes cuenta? <a href="/iniciar-sesion">Inicia Sesión aquí</a>
      </p>
    </div>
  );
}

export default RegisterForm;