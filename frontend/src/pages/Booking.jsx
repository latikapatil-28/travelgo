import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { destinations } from '../Data/destinations'

const inputClass =
  'w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400'

function Booking() {
  // Read ?destination=... from the URL
  const [searchParams] = useSearchParams()
  const selectedDestination = searchParams.get('destination') || ''

  const emptyForm = {
    name: '',
    email: '',
    phone: '',
    destination: selectedDestination,
    travelDate: '',
    travellers: 1,
    message: '',
  }

  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0]

  // Runs every time the user types or selects something
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  // Checks all fields and returns an object of error messages
  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.'
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits.'
    }

    if (!formData.destination) {
      newErrors.destination = 'Please select a destination.'
    }

    if (!formData.travelDate) {
      newErrors.travelDate = 'Please choose a travel date.'
    } else if (formData.travelDate < today) {
      newErrors.travelDate = 'Travel date cannot be in the past.'
    }

    if (Number(formData.travellers) < 1 || Number(formData.travellers) > 20) {
      newErrors.travellers = 'Travellers must be between 1 and 20.'
    }

    return newErrors
  }

  // Runs when the user clicks the submit button
  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      console.log('Booking data:', formData)
      setSubmitted(true)
    }
  }

  // Success message screen
  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Booking Request Sent!
          </h1>
          <p className="text-gray-600">
            Thank you, <strong>{formData.name}</strong>! We received your
            request for <strong>{formData.destination}</strong> on{' '}
            <strong>{formData.travelDate}</strong> for{' '}
            <strong>{formData.travellers}</strong> traveller(s). We will
            contact you soon at {formData.email}.
          </p>
          <button
            onClick={() => {
              setFormData(emptyForm)
              setSubmitted(false)
            }}
            className="mt-6 bg-sky-600 text-white px-6 py-2 rounded-full hover:bg-sky-700 transition"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Page header */}
      <section className="bg-sky-100 py-14 text-center px-4">
        <h1 className="text-4xl font-bold text-gray-800">Book Your Trip</h1>
        <p className="text-gray-600 mt-3">
          Fill in the form and our team will contact you.
        </p>
      </section>

      {/* Form */}
      <section className="max-w-2xl mx-auto px-4 pt-10">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-2xl shadow-md p-6 md:p-8 space-y-5"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={inputClass}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClass}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              maxLength={10}
              className={inputClass}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Selected Destination
            </label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">-- Select destination --</option>
              {destinations.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
            {errors.destination && (
              <p className="text-red-500 text-sm mt-1">{errors.destination}</p>
            )}
          </div>

          {/* Date and travellers side by side on bigger screens */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Travel Date
              </label>
              <input
                type="date"
                name="travelDate"
                value={formData.travelDate}
                onChange={handleChange}
                min={today}
                className={inputClass}
              />
              {errors.travelDate && (
                <p className="text-red-500 text-sm mt-1">{errors.travelDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number of Travellers
              </label>
              <input
                type="number"
                name="travellers"
                value={formData.travellers}
                onChange={handleChange}
                min="1"
                max="20"
                className={inputClass}
              />
              {errors.travellers && (
                <p className="text-red-500 text-sm mt-1">{errors.travellers}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message (optional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Any special request?"
              className={inputClass}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 text-white font-semibold py-3 rounded-full hover:bg-sky-700 transition"
          >
            Submit Booking
          </button>
        </form>
      </section>
    </div>
  )
}

export default Booking