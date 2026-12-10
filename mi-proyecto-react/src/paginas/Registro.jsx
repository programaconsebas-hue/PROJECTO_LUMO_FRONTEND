import Header from "../componentes/Header";
import RegisterForm from "../componentes/RegisterForm";
import Footer from "../componentes/Footer";

function Registro() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#76b9b8] flex items-center justify-center py-16 px-4">
        <RegisterForm />
      </main>

      <Footer />
    </div>
  );
}

export default Registro;