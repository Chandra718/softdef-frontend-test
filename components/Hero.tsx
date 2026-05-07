const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Plant Background"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-40 pb-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div className="text-white">

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Earth's Exhale
            </h1>

            <p className="mt-6 text-gray-300 max-w-xl text-lg">
              "Earth Exhale" symbolizes the purity and vitality
              of the Earth's natural environment and its
              essential role in sustaining life.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex items-center gap-5">

              <button className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300">
                Buy Now
              </button>

              <button className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center">
                  ▶
                </div>

                <span>Live Demo...</span>
              </button>

            </div>

            {/* Testimonial Card */}
            <div className="mt-16 w-[280px] backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-5">

              <div className="flex items-center gap-4">

                <img
                  src="/images/user.png"
                  alt="User"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-semibold">
                    Ronnie Hamill
                  </h3>

                  <p className="text-yellow-400 text-sm">
                    ★★★★★
                  </p>
                </div>

              </div>

              <p className="mt-4 text-sm text-gray-300 leading-relaxed">
                I can't express how thrilled I am with my new natural plants!
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center lg:justify-end">

            <div className="w-[340px] backdrop-blur-md bg-white/10 border border-white/20 rounded-[40px] p-8 text-white">

              <img
                src="/images/plant.png"
                alt="Plant"
                className="w-full object-contain"
              />

              <p className="mt-6 text-gray-300">
                Indoor Plant
              </p>

              <h2 className="text-3xl mt-2">
                Aglaonema plant
              </h2>

              <button className="mt-6 border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300">
                Buy Now
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;