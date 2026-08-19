"use client";

import { useState } from "react";
import Image from "next/image";
import logoImage from "../../../public/logo_asahimas.jpg";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setNotification(`Searching for: "${searchQuery}"`);
      setTimeout(() => setNotification(""), 3000);
      setSearchQuery("");
    } else {
      setNotification("Please enter a search term");
      setTimeout(() => setNotification(""), 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <nav className="bg-white shadow px-4 py-2 flex items-center justify-between fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center space-x-4 mx-10">
        <a href="/">
          <Image
            src={logoImage}
            alt="Logo"
            //   className="w-10 h-10"
            width={100}
          height={100}
        />
        </a>
      </div>
      <div className="flex items-center space-x-4">
        <form className="max-w-xs mx-auto" role="search">
          <div className="flex items-center gap-2.5 px-3 py-2.5 relative rounded-md bg-white outline-1 -outline-offset-1 outline-slate-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-blue-600">
            <label htmlFor="search" className="sr-only">
              Search
            </label>
            <input
              type="search"
              id="search"
              placeholder="Search..."
              required
              className="text-sm text-slate-900 w-full outline-none pr-10"
            />

            <button
              type="submit"
              aria-label="Search"
              className="absolute right-0 h-full px-3 flex items-center justify-center bg-blue-600 rounded-r-md cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 192.904 192.904"
                className="size-4 fill-white"
                aria-hidden="true"
              >
                <path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z"></path>
              </svg>
            </button>
          </div>
        </form>
        {notification && (
          <div className="fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-md shadow-lg animate-pulse">
            {notification}
          </div>
        )}
      </div>
    </nav>
  );
}
