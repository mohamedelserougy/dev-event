import Link from "next/link";
import React from "react";

const ExploreEventbtn = () => {
  return (
    <>
      <Link
        href="/events"
        className="
            inline-block mt-8 px-8 py-4
            bg-white text-black font-medium
            rounded-full shadow-lg
            hover:bg-gray-200 transition-all
          "
      >
        Explore Events
      </Link>
    </>
  );
};

export default ExploreEventbtn;
