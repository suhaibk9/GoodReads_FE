// "want_to_read" -> "Want To Read"
export const regexNormal = (name = "") =>
  name
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
