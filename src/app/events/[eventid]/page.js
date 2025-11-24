import Image from "next/image";

async function getPost(id) {
  const res = await fetch(`https://dummyjson.com/posts/${id}`);
  return await res.json();
}

const EventDetails = async ({ params }) => {
  const { eventid } = await params;
  const eventdetails = await getPost(eventid);

  // const { eventid } = useParams();
  // const [eventdetails, setEventDetails] = useState(null);

  // useEffect(() => {
  //   if (eventid) {
  //     getPost(eventid).then((data) => {
  //       setEventDetails(data);
  //       console.log(data);
  //     });
  //   }
  // }, [eventid]);

  return (
    <div className="pt-32 bg-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto p-6 bg-gray-800 bg-opacity-80 rounded-xl shadow-lg">
        <div className="w-full h-64 sm:h-96 relative rounded-lg overflow-hidden mb-6 shadow-md">
          <Image
            src="/events/event1.webp"
            alt="Event Details"
            fill
            className="object-cover"
          />
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
          {eventdetails.title}
        </h1>
        <p className="text-gray-300 mb-6 leading-relaxed">
          {eventdetails.body}
        </p>

        <div className="flex gap-6 text-gray-400 mb-6">
          <span className="flex items-center gap-1">
            {eventdetails.reactions?.likes ?? 0}
          </span>
          <span className="flex items-center gap-1">
            {eventdetails.reactions?.dislikes ?? 0}
          </span>
          <span>{eventdetails.views ?? 0} views</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {eventdetails.tags?.map((tag, idx) => (
            <span
              key={idx}
              className="bg-gray-700 hover:bg-gray-600 transition-colors px-3 py-1 rounded-full text-sm cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
