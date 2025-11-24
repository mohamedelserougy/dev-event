import React from "react";

const FeaturesSection = () => {
  return (
    <div>
      <section className="mt-32 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          Why Use DevEvent?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              All Events in One Place
            </h3>
            <p className="text-gray-400 text-sm">
              Browse every tech-related event happening around the world.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Smart Search</h3>
            <p className="text-gray-400 text-sm">
              Filter events by type, date, or location easily.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Create Your Event</h3>
            <p className="text-gray-400 text-sm">
              Add your event in minutes and reach thousands of developers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesSection;
