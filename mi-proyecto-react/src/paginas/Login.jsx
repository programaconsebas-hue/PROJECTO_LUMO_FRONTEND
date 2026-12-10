import Footer from "../componentes/Footer";
import Header from "../componentes/Header";
import FormularioLogin from "../componentes/LoginForm";

 function Login() {
  return (
    <main className="Login">
      <Header currentPage="login" />
      <section className="register-main login-main">
        <FormularioLogin />
      </section>
      <Footer />
    </main>
  );
}

export default Login;