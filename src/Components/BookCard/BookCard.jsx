import { Link } from "react-router-dom";

const BookCard = ({ data }) => (
  <Link to={`/book/${data._id}`} className="book">
    <div className="book-stand">
      <img
        src={data.imageUrl}
        // Open Library makes a smaller size, which is plenty for the grid.
        srcSet={
          data.imageUrl?.endsWith("-L.jpg")
            ? `${data.imageUrl.replace("-L.jpg", "-M.jpg")} 180w, ${data.imageUrl} 420w`
            : undefined
        }
        sizes="(min-width: 640px) 170px, 45vw"
        alt=""
        loading="lazy"
        className="book-cover"
      />
    </div>
    <h2 className="book-title mt-4 text-lg leading-snug">{data.title}</h2>
    <p className="mt-1">{data.author?.name || "Unknown author"}</p>
    <p className="mt-1 text-sm text-base-content/75">
      {[data.rating && `★ ${data.rating}`, data.genres?.[0]?.name]
        .filter(Boolean)
        .join(" · ")}
    </p>
  </Link>
);

export default BookCard;
