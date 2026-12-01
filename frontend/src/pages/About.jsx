const reasons = [
  { icon: '💰', title: 'Best Prices', text: 'Affordable packages with no hidden charges.' },
  { icon: '🧑‍✈️', title: 'Expert Guides', text: 'Friendly and experienced travel experts.' },
  { icon: '🛡️', title: 'Safe Travel', text: 'Your safety and comfort always come first.' },
  { icon: '📞', title: '24/7 Support', text: 'We are always here to help you on your trip.' },
]

function About() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-sky-100 py-14 text-center px-4">
        <h1 className="text-4xl font-bold text-gray-800">About TravelGo</h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Your trusted partner for simple, safe and memorable trips.
        </p>
      </section>

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-4 pt-12 grid gap-8 md:grid-cols-2 items-center">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80"
          alt="Travel road trip"
          className="w-full h-72 object-cover rounded-2xl shadow-md"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed mb-3">
            TravelGo is a travel agency that helps people explore beautiful
            places around the world. From weekend getaways to long holidays,
            we plan every detail so you can enjoy your trip without stress.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our team loves travel, and we work hard to bring you the best
            destinations, honest prices and friendly service.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="max-w-6xl mx-auto px-4 pt-12 grid gap-6 md:grid-cols-2">
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="text-4xl mb-3">🎯</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To make travel easy and affordable for everyone by offering
            well-planned tour packages and caring support at every step.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="text-4xl mb-3">🔭</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            To become a travel agency that people trust and recommend, helping
            them create happy memories that last a lifetime.
          </p>
        </div>
      </section>

      {/* Why choose us */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Why Choose Us
        </h2>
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

export default About