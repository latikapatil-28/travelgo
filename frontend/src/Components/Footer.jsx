import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-sky-900 text-sky-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        {/* Column 1: About */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">✈️ TravelGo</h3>
          <p className="text-sm leading-relaxed">
            Explore the world with us. We plan simple, safe and memorable trips
            for every traveller.
          </p>
        </div>

        {/* Column 2: Quick links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/destinations" className="hover:text-white">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-white">Packages</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li>📍 Mumbai, India</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@travelgo.com</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-sky-800 text-center text-sm py-4">
        © {new Date().getFullYear()} TravelGo. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer