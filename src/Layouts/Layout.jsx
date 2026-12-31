import Footer from "@/Components/Footer/Footer";
import Navbar from "@/Components/Navbar/Navbar";

const Layout = ({ children, bleed = false }) => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main
      className={`mx-auto w-full flex-1 ${
        bleed
          ? ""
          : "max-w-[100rem] px-(--gutter) pt-8 pb-20 sm:pt-14 sm:pb-28"
      }`}
    >
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;
