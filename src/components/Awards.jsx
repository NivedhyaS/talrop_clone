export default function Awards() {
  return (
    <section className="py-20 px-6 md:px-16 bg-white text-center">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        Awards & Recognition
      </h2>

      <p className="text-gray-600 mt-2">
        Celebrating milestones and excellence achieved along the journey.
      </p>

      {/* Video */}
      <div className="mt-12 max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg">
        <video 
          controls
          className="w-full rounded-xl"
        >
          <source src="/awards_video.mp4" type="video/mp4" />
        </video>
      </div>

    </section>
  );
}
