import { useState } from "react";
import { useDispatch } from "react-redux";

import Marble from "@/Components/Marble/Marble";
import Layout from "@/Layouts/Layout";

const FIELDS = {
  username: { label: "Username", type: "text", autoComplete: "username" },
  email: { label: "Email", type: "email", autoComplete: "email" },
  password: { label: "Password", type: "password" },
};

const AuthForm = ({
  title,
  fields,
  passwordAutoComplete,
  submitLabel,
  action,
  onSuccess,
  children,
}) => {
  const dispatch = useDispatch();
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((name) => [name, ""]))
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const result = await dispatch(action(values));
    setSubmitting(false);
    if (result.meta.requestStatus === "fulfilled") onSuccess();
    else setError(result.payload);
  };

  return (
    <Layout bleed>
      <div className="spread">
        <Marble className="max-[899px]:!min-h-28" />
        <div className="spread-page w-full max-w-2xl">
        <h1 className="page-title">
          {title}
        </h1>
        <form onSubmit={handleSubmit} className="mt-8">
          {fields.map((name) => (
            <div key={name} className="mb-5">
              <label htmlFor={name} className="mb-2 block font-semibold">
                {FIELDS[name].label}
              </label>
              <input
                type={FIELDS[name].type}
                autoComplete={FIELDS[name].autoComplete || passwordAutoComplete}
                id={name}
                name={name}
                required
                disabled={submitting}
                value={values[name]}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    [name]: event.target.value,
                  }))
                }
                className="input input-lg w-full border-secondary"
              />
            </div>
          ))}
          {error && (
            <p role="alert" className="mb-5 text-error">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary btn-lg w-full"
          >
            {submitting ? "Please wait…" : submitLabel}
          </button>
        </form>
        <p className="mt-6">{children}</p>
        </div>
      </div>
    </Layout>
  );
};

export default AuthForm;
