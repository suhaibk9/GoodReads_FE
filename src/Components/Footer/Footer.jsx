import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900 left-0 bottom-0 h-[10vh] flex flex-col  items-center justify-center text-white sm:p-20">
      <section>© Copyright 2026 | All Rights Reserved</section>
      <div className="flex gap-4 mt-2">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl"
        >
          <BsFacebook />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl"
        >
          <BsInstagram />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl"
        >
          <BsLinkedin />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-yellow-200 transition-all ease-in-out duration-100 cursor-pointer text-2xl"
        >
          <BsTwitter />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
