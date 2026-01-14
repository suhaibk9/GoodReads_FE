import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signIn } from "@/Redux/Slices/AuthSlice";
const SignIn = () => {
  const navigate = useNavigate();
  const [disableFlag, setDisableFlag] = useState(false);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  useEffect(() => {
    if (isLoggedIn) {
      navigate("/dashboard");
    }
  }, []);
  const dispatch = useDispatch();
  const [details, setDetails] = useState({
    email: "",
    password: "",
  });

  const handleSignIn = async (e) => {
    e.preventDefault();
    setDisableFlag(true);
    const res = await dispatch(signIn(details));

    if (res?.payload?.data?.success) {
      setDetails({
        email: "",
        password: "",
      });
      setDisableFlag(false);
      navigate("/dashboard");
    } else {
      setDisableFlag(false);
    }
  };
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center gap-5">
      <div className="max-sm:text-center">
        <h1 className="text-white text-5xl ">Sign In to your Account</h1>
      </div>
      <div>
        <p>
          Dont Have an Account ?
          <button
            className="ml-2 btn btn-success rounded-md text-xl text-center py-2 px-3"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </p>
      </div>
      <div className="w-full">
        <form
          className="flex flex-col justify-center items-center w-3/4 mx-auto"
          autoComplete="off"
          onSubmit={handleSignIn}
        >
          {/* email */}
          <div className="my-3 w-full flex justify-center">
            <input
              disabled={disableFlag}
              type="email"
              name="email"
              className="px-5 py-3 bg-white text-black rounded-sm w-full lg:w-[28%]"
              placeholder="Email..."
              value={details.email}
              onChange={(e) => {
                setDetails((prev) => {
                  return {
                    ...prev,
                    email: e.target.value,
                  };
                });
              }}
            />
          </div>
          {/* password */}
          <div className="my-3 w-full flex justify-center">
            <input
              disabled={disableFlag}
              type="password"
              name="password"
              className="px-5 py-3 bg-white text-black rounded-sm w-full lg:w-[28%]"
              placeholder="Password..."
              value={details.password}
              onChange={(e) => {
                setDetails((prev) => {
                  return { ...prev, password: e.target.value };
                });
              }}
            />
          </div>
          {/* submit */}
          <button
            disabled={disableFlag}
            className="btn btn-success py-5 px-5 mt-1 text-2xl"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};
export default SignIn;
