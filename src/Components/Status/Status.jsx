import { useSlow } from "@/Helpers/useSlow";

export const Loading = ({ label }) => {
  const slow = useSlow();
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24">
      <span className="loading loading-spinner loading-lg text-primary" />
      <span className="sr-only">{label}</span>
      {slow && (
        <p className="max-w-sm text-center">
          The demo server sleeps when nobody is using it. It is starting now,
          which can take up to a minute.
        </p>
      )}
    </div>
  );
};

export const Message = ({ title, children, action, alert }) => (
  <div
    role={alert ? "alert" : undefined}
    className="mx-auto max-w-md py-20 text-center"
  >
    <h2 className="text-2xl font-bold">{title}</h2>
    {children && <p className="mt-2 text-base-content/80">{children}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export const LoadError = ({ what, message, onRetry }) => (
  <Message
    alert
    title={`Could not load ${what}`}
    action={
      <button type="button" className="btn btn-primary" onClick={onRetry}>
        Try again
      </button>
    }
  >
    {message}
  </Message>
);
