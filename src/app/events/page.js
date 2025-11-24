import EventCard from "@/components/EventCard";
import React from "react";

async function getData() {
  let res = await fetch("https://dummyjson.com/posts", {
    cache: "no-store",
  });
  return await res.json();
}
const Events = async () => {
  const data = await getData();
  const posts = data.posts;
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8 pt-32">
        {posts?.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </>
  );
};

export default Events;
