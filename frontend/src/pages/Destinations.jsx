import DestinationCard from '../Components/DestinationsCard'
import { destinations } from '../Data/destinations'

function Destinations() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-sky-100 py-14 text-center px-4">
        <h1 className="text-4xl font-bold text-gray-800">Our Destinations</h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Choose from some of the most beautiful places in the world and start
          planning your next adventure.
        </p>
      </section>

      {/* All destinations */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((item) => (
            <DestinationCard key={item.id} destination={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Destinations