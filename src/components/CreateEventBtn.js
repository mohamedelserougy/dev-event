import Link from "next/link";
import React from "react";

const CreateEventBtn = () => {
  return (
    <div>
      <Link
        href="/create-event"
        className="
            inline-block mt-6 px-8 py-3
            bg-white text-black rounded-full
            font-semibold hover:bg-gray-200 transition
          "
      >
        Create Event
      </Link>
    </div>
  );
};

export default CreateEventBtn;
