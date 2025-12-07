import ServiceCard from "./ServiceCard";

const Services = () => {
  const allServices = [
    {
      id: 1,
      title: "Enchanted Garden Wedding",
      price: "৳15,000",
      description:
        "Transform your special day into a fairytale with lush florals and elegant outdoor decoration.",
      tag: "Wedding",
      image:
        "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1600",
    },
    {
      id: 2,
      title: "Luxury Birthday Setup",
      price: "৳8,000",
      description:
        "Premium birthday decoration with balloons, lights, backdrop and theme setup.",
      tag: "Birthday",
      image:
        "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1600",
    },
    {
      id: 3,
      title: "Corporate Event Decoration",
      price: "৳20,000",
      description:
        "Professional stage, lighting, branding and seating setup for corporate programs.",
      tag: "Corporate",
      image:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600",
    },
    {
      id: 2,
      title: "Luxury Birthday Setup",
      price: "৳8,000",
      description:
        "Premium birthday decoration with balloons, lights, backdrop and theme setup.",
      tag: "Birthday",
      image:
        "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1600",
    },
  ];

  return (
    <div className=" bg-gray-50 px-6 py-12">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Our Services</h1>
        <p className="text-gray-500 mt-1">
          Choose the perfect decoration package for your special event
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {allServices.map((service) => (
          <ServiceCard
            key={service.id}
            image={service.image}
            title={service.title}
            price={service.price}
            description={service.description}
            tag={service.tag}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
