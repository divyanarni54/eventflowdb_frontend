import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {

  return (

    <>
    
      <Navbar />

      <div className="main-layout">

        <Sidebar />

        <div className="page-content">

          {children}

        </div>

      </div>

    </>
  );
}

export default Layout;