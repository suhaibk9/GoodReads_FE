import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import emblem from "@/Assets/booknest-emblem.webp";

const Home = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <div className="flex flex-col items-center gap-10 py-6 md:flex-row-reverse md:justify-between md:py-14">
      <img
        className="size-56 sm:size-72 lg:size-96"
        src={emblem}
        width="480"
        height="480"
        alt=""
      />
      <div className="max-w-xl text-center md:text-left">
        <h1 className="font-serif text-4xl font-bold leading-tight text-primary sm:text-6xl">
          Keep track of every book you read
        </h1>
        <p className="mt-5 text-lg leading-relaxed">
          Browse books, then sort them into shelves for what you are reading,
          have read and want to read next.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          {isLoggedIn ? (
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Browse books
            </Link>
          ) : (
            <>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Sign up
              </Link>
              <Link
                to="/signin"
                className="btn btn-outline btn-secondary btn-lg"
              >
                Sign in
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
