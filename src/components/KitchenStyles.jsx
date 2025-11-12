import React from "react";

const styles = [
  {
    name: "Modern Kitchens",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Classic Kitchens",
    img: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "German Kitchens",
    img: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1",
  },  
  {
    name: "Bespoke Kitchens",
    img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80",
  },
];

function KitchenStyles() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-content mx-auto px-6 text-center">
        <h2 className="text-4xl font-heading text-gray-900 mb-10">
          Explore Our Kitchen Styles
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {styles.map((style, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <img
                src={style.img}
                alt={style.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>
              <h3 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-lg font-medium tracking-wide">
                {style.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default KitchenStyles;
