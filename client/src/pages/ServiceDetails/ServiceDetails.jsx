import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import BookingModal from "./BookingModal";

const ServiceDetails = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-gray-50 min-h-screen px-6 py-10">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Banner Image */}
          <div className="w-full h-80 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600"
              alt="Wedding Ceremony Decor"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Breadcrumb */}
          <p className="text-sm text-gray-400">
            Home &gt; Services &gt; Wedding Ceremony Decor
          </p>

          {/* Main Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title */}
              <div>
                <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full font-medium">
                  Event Decoration
                </span>

                <h1 className="text-3xl font-bold text-gray-900 mt-3">
                  Wedding Ceremony Decor
                </h1>

                <p className="text-purple-600 text-xl font-semibold mt-2">
                  $1,299 / Event
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-500 leading-relaxed">
                Create the wedding of your dreams with our bespoke ceremony
                decoration service. Our expert team specializes in crafting
                breathtaking environments that reflect your personal style and
                love story. From elegant floral arrangements and aisle runners
                to stunning altars and atmospheric lighting, we handle every
                detail to ensure your special day is as beautiful as you've
                imagined.
                <br />
                <br />
                We work closely with you to understand your vision, theme, and
                color palette. Whether you desire a classic, modern, rustic, or
                lavish celebration, our designers will bring it to life with
                creativity and precision, creating a memorable backdrop for your
                vows.
              </p>

              {/* What's Included */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  What’s Included
                </h2>

                <ul className="space-y-3">
                  {[
                    "Full consultation and concept design session",
                    "Customized altar or archway decoration",
                    "Aisle decor, including runner and chair arrangements",
                    "High-quality silk or fresh floral arrangements",
                    "Professional setup and breakdown service by our team",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-gray-600"
                    >
                      <CheckCircle size={18} className="text-purple-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Booking Summary Card */}
            <div className="bg-white rounded-2xl shadow-md p-6 h-fit">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Booking Summary
              </h2>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Service:</span>
                  <span className="font-medium text-gray-900">
                    Wedding Decor
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Price:</span>
                  <span className="font-medium text-gray-900">$1,299.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Unit:</span>
                  <span className="font-medium text-gray-900">Per Event</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm text-gray-600 mb-2">
                  Check Team Availability
                </p>
                <input
                  type="date"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <button
                onClick={() => setIsOpen(true)}
                className="mt-6 w-full bg-purple-500 hover:bg-purple-600 text-white py-2.5 rounded-full font-medium transition"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Related Services */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Related Services
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-2xl shadow-md overflow-hidden"
                >
                  <img
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800"
                    alt="Related Service"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-4 space-y-1">
                    <h3 className="font-semibold text-gray-900">
                      Corporate Event Styling
                    </h3>
                    <p className="text-sm text-gray-500">From $999</p>
                    <Link
                      to={`/service/${item._id}`}
                      className=" btn  text-purple-500 text-sm font-medium mt-2"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <BookingModal setIsOpen={setIsOpen} isOpen={isOpen} />
    </>
  );
};

export default ServiceDetails;
