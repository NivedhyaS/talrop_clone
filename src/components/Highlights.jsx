import React from "react";

const Highlights = () => {
  const cards = [
    {
      img: "/img1.jpg",
      month: "April",
      year: "2022",
      title: "MEGASTAR Mammootty",
      text: "The Indian Actor has joined Talrop's Ecosystem as brand ambassador of Steyp.",
    },
    {
      img: "/img2.jpg",
      month: "January",
      year: "2025",
      title: "Mr. GOPINATH Muthukad",
      text: "The Indian Magician and Motivational Speaker joins Talrop's Ecosystem.",
    },
    {
      img: "/img3.jpg",
      month: "June",
      year: "2024",
      title: "Mr. SHAJI N Karun",
      text: "Director & Cinematographer joins Talrop's Ecosystem.",
    },
  ];

  return (
    <section className="bg-[#0f5257] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-3">Highlights</h2>
        <p className="text-center text-lg opacity-80 mb-12">
          Discover key moments & milestones of Talrop's journey.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-lg bg-[#083c3e]"
            >
              <div className="relative">
                <img src={card.img} alt={card.title} className="w-full h-64 object-cover" />

                {/* Tag */}
                <div className="absolute top-3 right-3 bg-black bg-opacity-60 px-3 py-1 text-sm rounded">
                  {card.month} {card.year}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                <p className="text-sm opacity-90">{card.text}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Highlights;
