import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900 left-0 bottom-0 h-[10vh] flex flex-col  items-center justify-center text-white sm:p-20">
      <section>© Copyright 2026 | All Rights Reserved</section>
      <div className="flex gap-4 mt-2">
        <Link className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl">
          <BsFacebook />
        </Link>
        <Link className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl">
          <BsInstagram />
        </Link>
        <Link className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl">
          <BsLinkedin />
        </Link>
        <Link className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl">
          <BsTwitter />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
