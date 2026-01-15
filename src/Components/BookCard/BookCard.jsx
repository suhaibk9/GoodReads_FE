import { BsArrowRight } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
const BookCard = ({ data }) => {
  const navigate = useNavigate();
  return (
    <div className="card w-full sm:w-80 md:w-96 bg-base-100 shadow-xl border border-gray-700 hover:shadow-2xl transition-all duration-300">
      <figure className="h-60 overflow-hidden">
        <img
          src={data?.imageUrl}
          alt={data?.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </figure>
      <div className="card-body">
        <div className="flex justify-between items-start">
          <h2 className="card-title text-amber-500 font-bold">{data?.title}</h2>
          <div className="badge badge-secondary badge-outline text-xs">
            {data?.rating} ★
          </div>
        </div>

        <p className="text-sm text-gray-400 italic">
          By {data?.author?.name || "Unknown Author"}
        </p>

        <p className="text-sm text-gray-300 line-clamp-3">
          {data?.description}
        </p>

        <div className="flex flex-wrap gap-1 mt-2">
          {data?.genres?.map((g) => (
            <span key={g._id} className="badge badge-ghost text-xs">
              {g.name}
            </span>
          ))}
        </div>

        <div className="card-actions justify-between items-center mt-4 border-t border-gray-700 pt-3">
          <span className="text-xs text-gray-500">{data?.pages} Pages</span>
          <button
            className="btn btn-primary btn-sm gap-2"
            onClick={() => navigate("/book/" + data._id)}
          >
            View Details <BsArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};
export default BookCard;
