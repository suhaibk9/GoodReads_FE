import Layout from "@/Layouts/Layout";
import { useParams } from "react-router-dom";
import axiosInstance from "@/configs/axiosInstance";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBookToShelf, getAllShelves } from "@/Redux/Slices/ShelfSlice";
import { FaStar, FaBookOpen, FaCalendarAlt, FaUser } from "react-icons/fa";
import { regexNormal } from "@/Helpers/regexConvert";

const BookDescription = () => {
  const dispatch = useDispatch();
  const [bookData, setBookData] = useState();
  const { bookId } = useParams();
  const shelfData = useSelector((state) => state.shelf);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axiosInstance.get("/books/" + bookId);
      setBookData(res.data.data);
    };
    fetchData();
    dispatch(getAllShelves());
  }, [bookId, dispatch]);

  const handleAddToShelf = (shelfName) => {
    if (shelfName) {
      dispatch(addBookToShelf({ bookId, shelfName }));
    }
  };

  if (!bookData)
    return (
      <Layout>
        <div className="flex justify-center items-center h-[60vh]">
          <span className="loading loading-spinner loading-lg text-amber-500"></span>
        </div>
      </Layout>
    );

  const formattedDate = new Date(bookData.publishDate).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <Layout>
      <div className="min-h-[80vh] py-10">
        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Book Cover */}
          <div className="flex-shrink-0 flex justify-center lg:justify-start">
            <div className="relative group">
              <img
                src={bookData.imageUrl}
                alt={bookData.title}
                className="w-72 h-auto rounded-lg shadow-2xl border-4 border-amber-700 group-hover:border-amber-500 transition-all duration-300"
              />
              <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                <FaStar /> {bookData.rating}
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold font-serif text-amber-100">
              {bookData.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-2 text-xl text-amber-400">
              <FaUser />
              <span className="italic">by {bookData.author?.name}</span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2">
              {bookData.genres?.map((genre) => (
                <span
                  key={genre._id}
                  className="badge badge-lg bg-slate-700 text-amber-200 border-amber-600"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 text-slate-300 border-y border-slate-700 py-4">
              <div className="flex items-center gap-2">
                <FaBookOpen className="text-amber-500" />
                <span>{bookData.pages} Pages</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-amber-500" />
                <span>Published: {formattedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaStar className="text-amber-500" />
                <span>Rating: {bookData.rating} / 5</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-semibold text-amber-200 mb-3">
                Description
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                {bookData.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-4">
              <select
                className="select select-lg bg-slate-800 border-2 border-amber-600 text-amber-100 font-semibold w-64 focus:outline-none focus:border-amber-500"
                defaultValue=""
                onChange={(e) => handleAddToShelf(e.target.value)}
              >
                <option disabled value="">
                  📚 Add to Shelf
                </option>
                {shelfData.map((shelf) => (
                  <option key={shelf._id} value={shelf.name}>
                    📖 {regexNormal(shelf.name)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookDescription;
