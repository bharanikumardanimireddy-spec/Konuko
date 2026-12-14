import { useState } from 'react'

function App() {
  const [phone, setPhone] = useState('')

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-700">Konuko</h1>
          <p className="text-gray-500 mt-1">Admin Panel</p>
        </div>

        {/* Login Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            />
          </div>

          <button
            className="w-full bg-purple-700 text-white py-3 rounded-lg font-medium hover:bg-purple-800 transition-colors"
            onClick={() => alert('Auth will be connected in Module 2')}
          >
            Send OTP
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Konuko Admin • v0.1.0
        </p>
      </div>
    </div>
  )
}

export default App
