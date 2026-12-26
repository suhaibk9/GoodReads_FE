import { Link } from "react-router-dom";

const BookCard = ({ data }) => (
  <Link
    to={`/book/${data._id}`}
    className="group flex h-full gap-4 rounded-box border border-base-300 bg-base-200 p-4 transition-colors hover:border-primary"
  >
    <img
      src={data.imageUrl}
      alt=""
      loading="lazy"
      className="h-40 w-27 shrink-0 rounded bg-base-300 object-cover"
    />
    <div className="flex min-w-0 flex-col">
      <h2 className="line-clamp-2 text-lg font-bold leading-snug text-primary group-hover:underline">
        {data.title}
      </h2>
      <p className="mt-0.5 text-sm">{data.author?.name || "Unknown author"}</p>
      <p className="mt-2 line-clamp-3 text-sm text-base-content/80">
        {data.description}
      </p>
      <p className="mt-auto pt-2 text-sm text-base-content/80">
        {[
          data.rating && `★ ${data.rating}`,
          data.pages && `${data.pages} pages`,
          data.genres?.[0]?.name,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
    </div>
  </Link>
);

export default BookCard;
