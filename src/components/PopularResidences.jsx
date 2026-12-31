import dwelloHouse from "../assets/dwello-house.png";

function PopularResidences() {
  const properties = [
    {
      id: 1,
      name: "Luxury Family Home",
      location: "Beverly Hills, California",
      price: "$850,000",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,500 sq ft",
      image: dwelloHouse,
    },
    {
      id: 2,
      name: "Modern Family House",
      location: "San Francisco, California",
      price: "$750,000",
      bedrooms: 3,
      bathrooms: 2,
      area: "2,000 sq ft",
      image: dwelloHouse,
    },
    {
      id: 3,
      name: "Cozy Smart Home",
      location: "Seattle, Washington",
      price: "$650,000",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,800 sq ft",
      image: dwelloHouse,
    },
  ];

  return (
    <section className="bg-[#F8F8F6] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-5xl">
            Our Popular Residences
          </h2>

          <p className="mt-4 text-gray-600">
            Explore our most popular properties and find the perfect home for
            you.
          </p>
        </div>

        {/* Property Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <div
              key={property.id}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Property Image */}
              <img
                src={property.image}
                alt={property.name}
                className="h-64 w-full object-cover"
              />

              {/* Property Information */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {property.name}
                </h3>

                <p className="mt-2 text-gray-500">{property.location}</p>

                <h4 className="mt-5 text-2xl font-bold text-green-800">
                  {property.price}
                </h4>

                {/* Property Details */}
                <div className="mt-5 flex flex-wrap gap-4 border-t border-gray-200 pt-5 text-sm text-gray-600">
                  <span>🛏 {property.bedrooms} Beds</span>
                  <span>🛁 {property.bathrooms} Baths</span>
                  <span>📐 {property.area}</span>
                </div>

                {/* View Details Button */}
                <button className="mt-6 w-full rounded-lg bg-green-800 py-3 font-semibold text-white transition hover:bg-green-900">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularResidences;
