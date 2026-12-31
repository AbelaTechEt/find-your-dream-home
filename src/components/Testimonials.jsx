function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Addis Ababa, Ethiopia",
      image: "https://i.pravatar.cc/150?img=47",
      rating: 5,
      review:
        "Dwello made finding my dream home so easy. Their team was professional, supportive, and guided me through every step.",
    },
    {
      id: 2,
      name: "Michael Smith",
      location: "Bahir Dar, Ethiopia",
      image: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      review:
        "I had a wonderful experience with Dwello. The process was transparent, and I found the perfect home for my family.",
    },
    {
      id: 3,
      name: "Emily Davis",
      location: "Hawassa, Ethiopia",
      image: "https://i.pravatar.cc/150?img=44",
      rating: 5,
      review:
        "The customer service was excellent. The team understood my needs and helped me find a beautiful home.",
    },
  ];

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-5xl">
            What People Say About Dwello
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Discover what our happy customers say about their experience finding
            their dream homes with us.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="rounded-2xl border border-gray-200 bg-[#F8F8F6] p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              {/* Star Rating */}
              <div className="mb-5 flex gap-1 text-xl text-yellow-500">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <span key={index}>★</span>
                ))}
              </div>

              {/* Customer Review */}
              <p className="leading-7 text-gray-600">"{testimonial.review}"</p>

              {/* Customer Information */}
              <div className="mt-7 flex items-center gap-4 border-t border-gray-200 pt-5">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-gray-900">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
