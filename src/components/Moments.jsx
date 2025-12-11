export default function Moments() {
  return (
    <section className="py-20 px-6 md:px-16 bg-white">

      {/* Section Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
        Talrop’s Moments
      </h2>
      <p className="text-gray-600 text-center mt-2">
        Stay updated with Talrop's latest events and activities.
      </p>

      {/* Video + List Layout */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* LEFT — VIDEO PLAYER */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <video 
            controls
            className="w-full rounded-xl"
          >
            <source src="/moments_video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* RIGHT — TEXT CONTENT LIST */}
        <div className="space-y-6">

          <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition cursor-pointer">
            <h3 className="font-semibold text-lg text-gray-800">
              Talrop — Village School Innovation Challenge
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Empowering schools with digital tools and innovation.
            </p>
          </div>

          <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition cursor-pointer">
            <h3 className="font-semibold text-lg text-gray-800">
              Education + Technology Summit Kerala
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              A statewide mission to bring futuristic learning to students.
            </p>
          </div>

          <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition cursor-pointer">
            <h3 className="font-semibold text-lg text-gray-800">
              Talrop Media & Community Interaction Program
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Building a strong community through media and events.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
