import Footer from "../componentes/Footer";
import Header from "../componentes/Header";
import PasswordRecoveryForm from "../componentes/PasswordRecoveryForm";

function PasswordRecovery() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage="login" />
      <main className="flex-1 bg-[#76b9b8] flex items-center justify-center py-16 px-4">
        <PasswordRecoveryForm />
      </main>
      <Footer />
    </div>
  );
}

export default PasswordRecovery;