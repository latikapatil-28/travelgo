import { Link } from 'react-router-dom'

function PackageCard({ pkg }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <img
        src={pkg.image}
        alt={pkg.name}
        className="h-52 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800">{pkg.name}</h3>
        <p className="text-sm text-gray-500 mt-1">📍 {pkg.destination}</p>
        <p className="text-sm text-gray-500">🕒 {pkg.duration}</p>
        <p className="text-lg font-bold text-sky-600 mt-3">
          ₹{pkg.price.toLocaleString('en-IN')}
        </p>

        <div className="flex gap-3 mt-4">
          <Link
            to={`/packages/${pkg.id}`}
            className="flex-1 text-center border border-sky-600 text-sky-600 text-sm py-2 rounded-full hover:bg-sky-50 transition"
          >
            View Details
          </Link>
        <Link
            to={`/booking?destination=${pkg.destination}`}
            className="flex-1 text-center bg-sky-600 text-white text-sm py-2 rounded-full hover:bg-sky-700 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PackageCard