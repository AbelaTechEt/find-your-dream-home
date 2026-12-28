function Hero() {
  return (
    <section className="bg-[#F8F8F6] px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Hero Heading */}
        <div className="max-w-2xl mb-10">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Find Your <span className="text-green-800">Dream</span> Home
          </h1>

          <p className="text-gray-600 mt-5 text-lg">
            Discover the perfect place to call home. Explore our beautiful
            properties and find a home that matches your lifestyle.
          </p>
        </div>

        {/* Hero Image */}
        <div className="w-full h-[350px] md:h-[500px] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9"
            alt="Beautiful modern dream house"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
