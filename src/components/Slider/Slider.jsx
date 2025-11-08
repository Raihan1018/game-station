import React from "react";

const slides = [
  {
    img: "https://plus.unsplash.com/premium_photo-1682097234698-eb9040b2072d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FsbCUyMG9mJTIwZHV0eXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    heading: "Call of Duty: Warzone",
  },
  {
    img: "https://media.istockphoto.com/id/1142833670/photo/chiseled-iron-letter-v-lowercase-3d-render-game-or-movie-title-font-isolated-on-black.webp?a=1&b=1&s=612x612&w=0&k=20&c=oHo7SYZin42pacflGSsFMHhCZ05b_OFtj8qM6kLaXaA=",
    heading: "Valorant",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1668902221099-c900487d724a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9ydG5pdGUlMjBnYW1pbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    heading: "Fortnite",
  },
  {
    img: "https://images.unsplash.com/photo-1661347999669-e935ec73f76b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8R2Vuc2hpbiUyMEltcGFjdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    heading: "Genshin Impact",
  },
];

const Slider = () => {
  return (
    <div className="w-full">
      <div className="carousel w-full relative">
        {slides.map((slide, index) => (
          <div
            key={index}
            id={`item${index + 1}`}
            className="carousel-item w-full relative"
          >
            <img
              src={slide.img}
              className="w-full h-[400px] md:h-[600px] lg:h-[400px] object-cover"
              alt={slide.heading}
            />
            {/* Overlay for text */}
            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-black/30 p-2 rounded">
                {slide.heading}
              </h2>
            </div>
          </div>
        ))}
      </div>
      <div className="flex w-full justify-center gap-2 py-2">
        {slides.map((_, index) => (
          <a key={index} href={`#item${index + 1}`} className="btn btn-xs">
            {index + 1}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Slider;
