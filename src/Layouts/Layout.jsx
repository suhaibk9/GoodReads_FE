import Footer from "@/Components/Footer/Footer";
import Navbar from "@/Components/Navbar/Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex justify-center items-start p-1 overflow-auto">
        <div className="w-[80%] my-10">{children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
