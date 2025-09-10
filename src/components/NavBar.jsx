import { Puzzle } from "lucide-react";
import { useState } from "react";
import { AlignJustify } from "lucide-react";
import { House, Plus, Clock4, ListCheck } from "lucide-react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const NavBar = () => {
  const [mobileView, setMobileView] = useState(false);
  motion;
  const navigate = useNavigate();
  const toggleView = () => {
    setMobileView(!mobileView);
  };

  function homeNav() {
    navigate("/");
  }
  function addNav() {
    navigate("/create");
  }
  function listNav() {
    navigate("/watchlist");
  }
  function completedNav() {
    navigate("/completed");
  }

  return (
    <div>
      <div>
        <nav className="flex w-full sticky top-0 justify-between items-center min-h-10 border-b border-b-black/20 px-4">
          <h1 className="flex items-center px-2 font-bold tracking-wide text-2xl">
            {" "}
            <Puzzle className="text-black mx-1  h-4 w-4" />
            CineList
          </h1>
          <div>
            <ul className="hidden md:flex justify-between space-x-5 tracking-wide mr-10 text-xs text-black/70 font-semibold">
              <li
                onClick={homeNav}
                className="hover:text-black cursor-pointer transition"
              >
                Home
              </li>
              <li
                onClick={addNav}
                className="hover:text-black cursor-pointer transition"
              >
                Add Movie
              </li>
              <li
                onClick={listNav}
                className="hover:text-black cursor-pointer transition"
              >
                WatchList
              </li>
              <li
                onClick={completedNav}
                className="hover:text-black cursor-pointer transition"
              >
                Completed
              </li>
            </ul>
          </div>
          <div className="md:hidden">
            {" "}
            {mobileView ? (
              <X onClick={toggleView} />
            ) : (
              <AlignJustify onClick={toggleView} />
            )}
          </div>
        </nav>
        <AnimatePresence>
          {mobileView && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute w-full md:hidden flex  justify-end items-center"
            >
              <ul className=" bg-black text-white rounded flex flex-col space-x-5 tracking-wide space-y-6 p-6 text-sm  font-semibold w-1/2 pb-10">
                <li
                  onClick={homeNav}
                  className="flex items-center cursor-pointer transition border-b pb-2 border-b-white/50 w-fit"
                >
                  <House className="h-4 w-4 mr-1" />
                  Home
                </li>
                <li
                  onClick={addNav}
                  className="flex items-center cursor-pointer transition border-b pb-2 border-b-white/50 w-fit"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Movie
                </li>
                <li
                  onClick={listNav}
                  className="flex items-center cursor-pointer transition border-b pb-2 border-b-white/50 w-fit"
                >
                  <Clock4 className="h-4 w-4 mr-1" />
                  WatchList
                </li>
                <li
                  onClick={completedNav}
                  className="flex items-center cursor-pointer transition border-b pb-2 border-b-white/50 w-fit"
                >
                  <ListCheck className="h-4 w-4 mr-1" />
                  Completed
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NavBar;
