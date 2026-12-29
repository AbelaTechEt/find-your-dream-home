function WhyChooseUs() {
  const features = [
    {
      title: "Expert Guidance",
      description:
        "Benefit from our team's seasoned expertise for a smooth buying experience.",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M12 2C7.6 2 4 5.6 4 10c0 5.2 8 12 8 12s8-6.8 8-12c0-4.4-3.6-8-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
        </svg>
      ),
    },
    {
      title: "Personalized Service",
      description:
        "Our services adapt to your unique needs, making your journey stress-free.",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a8 8 0 0 1 13.5-5.8L15 16.7a4.5 4.5 0 0 0-3-.7 5 5 0 0 0-5 5H4Zm14.5-9.5 1.4 1.4-4.9 4.9-2.4.6.6-2.4 5.3-4.5Z" />
        </svg>
      ),
    },
    {
      title: "Transparent Process",
      description:
        "Stay informed with our clear and honest approach to buying your home.",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M9 2h6v2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3V2Zm-1 8v2h8v-2H8Zm0 4v2h8v-2H8Zm0 4v1h5v-1H8Z" />
        </svg>
      ),
    },
    {
      title: "Exceptional Support",
      description:
        "Providing peace of mind with our responsive and attentive customer service.",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M2 12.5 7.5 7l4 1 2-1 8 6-5.5 6-5-3-3 2L2 12.5Zm6.5-6 2-2 5 1 2 2-3 2-4-1-2-2Z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-[#261710] md:text-3xl">
            Why Choose Us
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs font-medium leading-5 text-[#493B34] md:text-sm">
            Elevating Your Home Buying Experience with Expertise, Integrity,
            <br className="hidden sm:block" />
            and Unmatched Personalized Service
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="min-h-[130px] rounded-xl bg-[#DEC7B9] p-4 shadow-[0_4px_12px_rgba(50,30,20,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Icon Container */}
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-[#FFF9F5] text-[#261710]">
                {feature.icon}
              </div>

              {/* Card Title */}
              <h3 className="mb-2 text-xs font-bold text-[#261710]">
                {feature.title}
              </h3>

              {/* Card Description */}
              <p className="text-[11px] leading-[1.5] text-[#493B34]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
