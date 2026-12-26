// The API puts its message in `err`, which is sometimes not plain text. There
// is no response at all when the server is down or still starting up.
export const getErrorMessage = (error, fallback) => {
  const status = error.response?.status;
  if (!status || status >= 500) {
    return "The server is not responding. It may be starting up, so try again in a minute.";
  }
  const { err, message } = error.response.data || {};
  return [err, message].find((text) => text && typeof text === "string") || fallback;
};
