import { useState } from 'react'
import PackageCard from '../Components/PackageCard'
import { packages } from '../Data/packages'

function Packages() {
  const [searchText, setSearchText] = useState('')

  const filteredPackages = packages.filter((item) =>
    item.destination.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div>
      {/* Page header */}
      <section className="bg-sky-100 py-14 text-center px-4">
        <h1 className="text-4xl font-bold text-gray-800">Tour Packages</h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Find the perfect trip for you. Search by destination name.
        </p>

        {/* Search box */}
        <input
          type="text"
          placeholder="Search destination (e.g. Bali)"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="mt-6 w-full max-w-md px-5 py-3 rounded-full border border-sky-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
      </section>

      {/* Package cards */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        {filteredPackages.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((item) => (
              <PackageCard key={item.id} pkg={item} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-lg">
            No packages found for "{searchText}". Try another destination.
          </p>
        )}
      </section>
    </div>
  )
}

export default Packages