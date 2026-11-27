import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

// Layout principal: Header e Footer em todas as páginas; a página da rota atual entra no <Outlet />
function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900 transition-colors dark:bg-gray-900 dark:text-gray-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
