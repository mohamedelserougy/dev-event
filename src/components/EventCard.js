import Link from "next/link";

const EventCard = ({ event }) => {
  console.log(event);

  return (
    <Link href={`/events/${event.id}`}>
      <div className="bg-gray-900 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer">
        <h2 className="text-xl font-bold mb-2">{event.title}</h2>

        <p className="text-gray-300 text-sm mb-4">
          {event.body.slice(0, 100)}...
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {event.tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-gray-700 text-gray-200 text-xs px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center text-gray-400 text-sm">
          <div className="flex gap-4">
            <span>👍 {event.reactions.likes}</span>
            <span>👎 {event.reactions.dislikes}</span>
          </div>
          <div>👁 {event.views} views</div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
