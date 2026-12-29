import heroImage from "../assets/dwello-house.png";

function Stats() {
  const statistics = [
    {
      number: "8K+",
      label: "Houses Available",
    },
    {
      number: "6K+",
      label: "Houses Sold",
    },
    {
      number: "2K+",
      label: "Trusted Agents",
    },
  ];

  return (
    <section className="bg-white px-6 py-16 md:px-12 lg:px-20">
      {/* Stats Section */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        {/* House Image */}
        <div className="w-full">
          <img
            src={heroImage}
            alt="Modern Dream Home"
            className="h-[250px] w-full rounded-xl object-cover sm:h-[300px] md:h-[280px] lg:h-[300px]"
          />
        </div>

        {/* Content Section */}
        <div className="w-full">
          {/* Heading */}
          <h2 className="text-3xl font-bold leading-tight text-[#261710] md:text-4xl">
            We Help You To Find
            <br />
            Your Dream Home
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-xl text-sm leading-6 text-[#493B34]">
            From cozy cottages to luxurious estates, our dedicated team guides
            you through every step of the journey, ensuring your dream home
            becomes a reality.
          </p>

          {/* Statistics */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {statistics.map((item) => (
              <div key={item.label}>
                <h3 className="text-3xl font-bold text-[#38251B] md:text-4xl">
                  {item.number}
                </h3>

                <p className="mt-2 text-xs font-medium text-[#493B34] sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
