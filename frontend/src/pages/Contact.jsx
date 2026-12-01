import { useState } from 'react'

const inputClass =
  'w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

function Contact() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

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

    if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      console.log('Contact message:', formData)
      setSubmitted(true)
      setFormData(emptyForm)
    }
  }

  return (
    <div>
      {/* Page header */}
      <section className="bg-sky-100 py-14 text-center px-4">
        <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Have a question or need help planning your trip? Send us a message.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-12 grid gap-8 md:grid-cols-3">
        {/* Contact details */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4 h-fit">
          <h2 className="text-2xl font-bold text-gray-800">Get in Touch</h2>
          <p className="text-gray-600">📍 Mumbai, India</p>
          <p className="text-gray-600">📞 +91 98765 43210</p>
          <p className="text-gray-600">✉️ hello@travelgo.com</p>
          <p className="text-gray-600">🕒 Mon - Sat, 9 AM to 6 PM</p>
        </div>

        {/* Form or success message */}
        <div className="md:col-span-2">
          {submitted ? (
            <div className="bg-white rounded-2xl shadow-md p-8 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Message Sent!
              </h2>
              <p className="text-gray-600">
                Thank you for contacting us. We will reply to you soon.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 bg-sky-600 text-white px-6 py-2 rounded-full hover:bg-sky-700 transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-2xl shadow-md p-6 md:p-8 space-y-5"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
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

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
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

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message here..."
                  className={inputClass}
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 text-white font-semibold py-3 rounded-full hover:bg-sky-700 transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

export default Contact