import { Link } from 'react-router-dom'
import DestinationCard from '../Components/DestinationsCard'
import PackageCard from '../Components/PackageCard'
import { destinations } from '../Data/destinations'
import { packages } from '../Data/packages'

const reasons = [
  { icon: '💰', title: 'Best Prices', text: 'Affordable packages with no hidden charges.' },
  { icon: '🧑‍✈️', title: 'Expert Guides', text: 'Friendly and experienced travel experts.' },
  { icon: '🛡️', title: 'Safe Travel', text: 'Your safety and comfort always come first.' },
  { icon: '📞', title: '24/7 Support', text: 'We are always here to help you on your trip.' },
]

function Home() {
  return (
    <div>
      {/* 1. Hero section */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center text-center text-white bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 px-4 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Explore the World With Us
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Discover amazing places, enjoy easy booking and create memories
            that last forever.
          </p>
          <Link
            to="/destinations"
            className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-semibold px-8 py-3 rounded-full transition"
          >
            Explore Now
          </Link>
        </div>
      </section>

      {/* 2. Popular destinations */}
      <section className="max-w-6xl mx-auto px-4 pt-16">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Popular Destinations
        </h2>
        <p className="text-center text-gray-500 mt-2 mb-10">
          Places our travellers love the most
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.slice(0, 3).map((item) => (
            <DestinationCard key={item.id} destination={item} />
          ))}
        </div>
      </section>

      {/* 3. Popular packages */}
      <section className="max-w-6xl mx-auto px-4 pt-16">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Popular Tour Packages
        </h2>
        <p className="text-center text-gray-500 mt-2 mb-10">
          Hand-picked trips at great prices
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.slice(0, 3).map((item) => (
            <PackageCard key={item.id} pkg={item} />
          ))}
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="max-w-6xl mx-auto px-4 pt-16">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Why Choose Us
        </h2>
        <p className="text-center text-gray-500 mt-2 mb-10">
          Travel made simple, safe and enjoyable
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home