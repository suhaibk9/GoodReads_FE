import { useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";

import AuthForm from "@/Components/AuthForm/AuthForm";
import { signIn } from "@/Redux/Slices/AuthSlice";

const FIELDS = ["email", "password"];

const SignIn = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const location = useLocation();

  // Also runs right after signing in, and returns to the page first asked for.
  if (isLoggedIn) {
    return <Navigate to={location.state?.from || "/dashboard"} replace />;
  }

  return (
    <AuthForm
      title="Sign in"
      fields={FIELDS}
      passwordAutoComplete="current-password"
      submitLabel="Sign in"
      action={signIn}
      onSuccess={() => {}}
    >
      New to Book Nest?{" "}
      <Link to="/signup" className="link text-primary">
        Create an account
      </Link>
    </AuthForm>
  );
};

export default SignIn;
