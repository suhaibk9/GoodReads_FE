import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import Marble from "@/Components/Marble/Marble";
import { Drift, ScrollWords } from "@/Components/Motion/Motion";

const Home = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <>
      <div className="spread overflow-hidden">
        <Drift className="grid">
          <Marble />
        </Drift>
        <div className="spread-page">
          <h1 className="home-title">Keep track of every book you read</h1>
          <p className="mt-7 max-w-[42ch] text-xl leading-relaxed">
            Sort books into shelves for what you are reading, have read and want
            to read next.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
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
      <div className="statement">
        <ScrollWords>
          Open a book to see what it is about, then put it on a shelf or start a
          shelf of your own.
        </ScrollWords>
      </div>
    </>
  );
};

export default Home;
