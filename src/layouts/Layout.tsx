import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Modal from "../components/Modal";
import Notification from "../components/Notification";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="container mx-auto py-16">
        <Outlet />
      </main>
      {/* Outlet renderiza el contenido adicional de las otras vistas, aparte del Layout esperando */}
      {/* El Layout puede ser un Header, Footer tambien o ambos juntos, etc... */}

      <Modal />
      <Notification />
    </>
  );
}
