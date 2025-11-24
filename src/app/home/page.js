import CreateEventBtn from "@/components/CreateEventBtn";
import ExploreEventbtn from "@/components/ExploreEventbtn";
import FeaturesSection from "@/components/FeaturesSection";
import React from "react";

const home = () => {
  return (
    <>
      <main className="text-white pt-32">
        <section className="text-center px-5">
          <h1 className="text-5xl font-bold leading-tight">
            Discover Developer Events <br />
            <span className="text-gray-300">All In One Place</span>
          </h1>

          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Hackathons, meetups, and conferences — everything developers need to
            stay updated, organized in one platform built for the tech
            community.
          </p>

          <ExploreEventbtn></ExploreEventbtn>
        </section>

        <FeaturesSection></FeaturesSection>

        <section className="mt-32 text-center mb-20">
          <h2 className="text-3xl font-semibold">Ready to Share Your Event?</h2>
          <p className="text-gray-300 mt-3">
            Create your event and connect with the right audience.
          </p>

          <CreateEventBtn></CreateEventBtn>
        </section>
      </main>
    </>
  );
};

export default home;
