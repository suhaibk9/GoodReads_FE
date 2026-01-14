import Footer from "@/Components/Footer/Footer";
import Navbar from "@/Components/Navbar/Navbar";

const Layout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <div className="h-[90vh] flex justify-center items-start p-1">
        <div className="w-[80%]">{children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
