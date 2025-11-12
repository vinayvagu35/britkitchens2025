import React from "react";

const quartzTypes = [
    {
      name: "Calacatta Gold",
      img: "https://images.pexels.com/photos/6589040/pexels-photo-6589040.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1",
    },
    {
      name: "Carrara White",
      img: "https://images.pexels.com/photos/6589061/pexels-photo-6589061.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1",
    },
    {
        name: "Concrete Mist",
        img: "https://images.pexels.com/photos/3735485/pexels-photo-3735485.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1",
    }, 
    {
      name: "Jet Black",
      img: "https://images.pexels.com/photos/6074931/pexels-photo-6074931.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1",
    },
  ];  

function QuartzWorktops() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-content mx-auto px-6 text-center">
        <h2 className="text-4xl font-heading text-gray-900 mb-10">
          Premium Quartz Worktops
        </h2>
        <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
          Discover our curated selection of high-quality quartz surfaces.
          Perfectly matched to our bespoke kitchen designs, combining durability
          with timeless elegance.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {quartzTypes.map((stone, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <img
                src={stone.img}
                alt={stone.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>
              <h3 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-lg font-medium tracking-wide">
                {stone.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuartzWorktops;
