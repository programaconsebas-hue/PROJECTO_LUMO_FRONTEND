import { useState } from "react";
import Icon from "./Icon";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Tus datos están listos. Conecta el servicio de autenticación para iniciar sesión.");
  }

  function handleSocial(provider) {
    setMessage(`El inicio con ${provider} estará disponible al conectar la autenticación.`);
  }

  return (
    <div className="register-card login-card">
      <h1>Iniciar Sesión</h1>
      <p className="register-subtitle">Qué bueno verte de nuevo. Ingresa tus datos para continuar.</p>

      <div className="social-register">
        <button type="button" onClick={() => handleSocial("Google")}>
          <Icon name="google" size={20} />
          Iniciar con Google
        </button>
        <button type="button" onClick={() => handleSocial("Apple")}>
          <Icon name="apple" size={20} />
          Iniciar con Apple
        </button>
      </div>

      <div className="register-divider">
        <span>O INGRESA CON TU CORREO</span>
      </div>

      <form className="register-form login-form" onSubmit={handleSubmit}>
        <label>
          Correo Electrónico
          <input name="email" type="email" placeholder="correo@example.com" required />
        </label>
        <label>
          <span className="password-label">
            Contraseña
            <a href="/recuperar-contrasena">¿Olvidaste tu contraseña?</a>
          </span>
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

        <label className="terms-check remember-check">
          <input
            checked={rememberSession}
            type="checkbox"
            onChange={(event) => setRememberSession(event.target.checked)}
          />
          <span>Mantener sesión iniciada</span>
        </label>

        <button className="register-submit" type="submit">Ingresar a mi Cuenta</button>
      </form>

      {message && <p className="register-message" role="status">{message}</p>}

      <p className="login-prompt">
        ¿No tienes una cuenta? <a href="/registro">Regístrate gratis aquí</a>
      </p>
    </div>
  );
}
