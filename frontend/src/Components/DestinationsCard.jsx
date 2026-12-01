import { Link } from 'react-router-dom'

function DestinationCard({ destination }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <img
        src={destination.image}
        alt={destination.name}
        className="h-52 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800">
          {destination.name}
        </h3>
        <p className="text-sm text-sky-600 mb-2">{destination.country}</p>
        <p className="text-gray-600 text-sm mb-4">{destination.description}</p>
        <Link
          to="/packages"
          className="inline-block bg-sky-600 text-white text-sm px-4 py-2 rounded-full hover:bg-sky-700 transition"
        >
          View More
        </Link>
      </div>
    </div>
  )
}

export default DestinationCard