import { Link, useParams } from 'react-router-dom'
import { packages } from '../Data/packages'

function PackageDetails() {
  const { id } = useParams()
  const pkg = packages.find((item) => item.id === Number(id))

  // If no package matches the id in the URL
  if (!pkg) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Package not found 😕
        </h1>
        <Link to="/packages" className="text-sky-600 hover:underline">
          ← Back to all packages
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link to="/packages" className="text-sky-600 hover:underline text-sm">
        ← Back to all packages
      </Link>

      {/* Top part: image + main info */}
      <div className="grid gap-8 md:grid-cols-2 mt-6">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-72 md:h-full object-cover rounded-2xl shadow-md"
        />

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800">{pkg.name}</h1>
          <p className="text-gray-500 mt-2">📍 {pkg.destination}</p>
          <p className="text-gray-500">🕒 {pkg.duration}</p>
          <p className="text-3xl font-bold text-sky-600 mt-4">
            ₹{pkg.price.toLocaleString('en-IN')}
            <span className="text-sm font-normal text-gray-500"> / person</span>
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed">
            {pkg.description}
          </p>

          <Link
            to={`/booking?destination=${pkg.destination}`}
            className="inline-block mt-6 bg-sky-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-sky-700 transition"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Included services */}
      <section className="bg-white rounded-2xl shadow-md p-6 mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          What's Included
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {pkg.included.map((service) => (
            <li key={service} className="text-gray-700">
              ✅ {service}
            </li>
          ))}
        </ul>
      </section>

      {/* Itinerary */}
      <section className="bg-white rounded-2xl shadow-md p-6 mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Travel Itinerary
        </h2>
        <div className="space-y-4">
          {pkg.itinerary.map((plan, index) => (
            <div key={index} className="flex gap-4">
              <div className="shrink-0 bg-sky-100 text-sky-700 font-semibold rounded-full px-4 py-1 h-fit">
                Day {index + 1}
              </div>
              <p className="text-gray-700">{plan}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default PackageDetails