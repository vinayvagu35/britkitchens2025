import React from "react";

function Hero() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-content mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-heading text-gray-900 mb-6">
          Bespoke Kitchens, Crafted for Modern Living
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10">
          At BritKitchens, we design and deliver bespoke kitchens that combine
          timeless craftsmanship with innovative modern design. Every space is
          built with precision, elegance, and functionality in mind.
        </p>

        <div className="flex justify-center gap-6">
          <button className="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:opacity-90 transition">
            Explore Kitchens
          </button>
          <button className="px-6 py-3 border border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-white transition">
            View Worktops
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
