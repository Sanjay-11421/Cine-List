import { motion } from "motion/react";
import NavBar from "./NavBar";
import { useEffect, useState } from "react";
import axios from "axios";

const MyWatchlist = () => {
  motion;
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("https://cinelist-1.onrender.com/home")
      .then((data) => setMovies(data.data));
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`https://cinelist-1.onrender.com/removemovie/${id}`)
      .then(
        axios
          .get("https://cinelist-1.onrender.com/home")
          .then((data) => setMovies(data.data))
      );
  };
  const handleComplete = (id) => {
    axios
      .delete(`https://cinelist-1.onrender.com/WatchedMovies/${id}`)
      .then(
        axios
          .get("https://cinelist-1.onrender.com/home")
          .then((data) => setMovies(data.data))
      );
  };

  return (
    <div>
      <NavBar />
      <motion.div
        initial={{ y: 25 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="h-[90vh] flex flex-col justify-center items-center"
      >
        <div>
          <h1 className="font-bold text-3xl md:text-5xl md:m-5 tracking-wide">
            My Watchlist
          </h1>
        </div>

        <div className=" shadow-md shadow-black m-10 mx-20 md:m-0 md:mx-0 rounded-md ">
          <table className="md:min-w-1/4   overflow-hidden rounded-md">
            <thead>
              <tr className="text-left md:text-lg  bg-gray-800 text-white tracking-wider">
                <th className="pl-4 md:px-4 py-3">Movie</th>
                <th className="pl-4 md:px-4 py-3">Genre</th>
                <th className="pl-4 md:px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="">
              {movies.map((movie) => (
                <tr key={movie.id} className="even:bg-gray-100">
                  <td className="pl-4 md:px-4 py-3 font-semibold md:text-lg ">
                    {movie.moviename}
                  </td>
                  <td className="pl-4 md:px-4 py-3 text-sm md:text-md font-light text-gray-600">
                    {movie.genre}
                  </td>
                  <td className="pl-4 md:px-4 py-3 flex  flex-wrap justify-center items-center space-y-2 md:space-y-0">
                    <button
                      onClick={() => handleComplete(movie.id)}
                      className="px-3 py-1 md:text-lg text-sm tracking-wide border-black mr-2 bg-gray-400 hover:bg-gray-500 cursor-pointer text-white transition rounded-md font-light"
                    >
                      Completed
                    </button>
                    <button
                      onClick={() => handleDelete(movie.id)}
                      className="px-3 py-1 md:text-lg text-sm tracking-wide cursor-pointer bg-gray-700 hover:bg-gray-900 text-white transition rounded-md"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default MyWatchlist;
