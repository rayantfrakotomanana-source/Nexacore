import { useState } from 'react'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [selectedGender, setSelectedGender] = useState('')

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      
      <div 
        className={`bg-white rounded-2xl shadow-xl w-full max-w-4xl flex overflow-hidden transition-all duration-500 ${
          isLogin ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        
        {/* BLUE WELCOME PANEL (moves left/right) */}
        <div className="w-1/2 bg-blue-600 text-white p-10 flex flex-col justify-center transition-all duration-500">
          <h1 className="text-4xl font-bold mb-4">Welcome to Nexacore</h1>
          <p className="text-blue-100 text-xl font-medium">
            WHERE WORKS MEETS OPPORTUNITY
          </p>
        </div>

        {/* FORM SIDE */}
        <div className="w-1/2 p-10 transition-all duration-300">
          
          {/* ========== LOGIN ========== */}
          {isLogin && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Sign In</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mb-4">
                Sign In
              </button>

              <button className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 mb-6">
                <span>🔵</span> Sign in with Google
              </button>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <span onClick={() => setIsLogin(false)} className="text-blue-600 font-medium cursor-pointer hover:underline">
                  Sign Up
                </span>
              </p>
            </div>
          )}

          {/* ========== REGISTER ========== */}
          {!isLogin && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                <input 
                  type="date" 
                  required 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" 
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" required placeholder="+261 34 00 000 00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              {/* Gender Selection with Hover + Click */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <div className="flex gap-3">
                  {['Male', 'Female', 'Other'].map((gender) => (
                    <div
                      key={gender}
                      onClick={() => setSelectedGender(gender)}
                      className={`flex-1 border p-3 text-center rounded-lg cursor-pointer transition-all
                        ${selectedGender === gender 
                          ? 'border-blue-600 bg-blue-50 text-blue-600' 
                          : 'border-gray-300 hover:border-blue-400'}`}
                    >
                      {gender === 'Male' && '👨'} 
                      {gender === 'Female' && '👩'} 
                      {gender === 'Other' && '⚧'} {gender}
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-between items-center mt-4">
                <button 
                  onClick={() => setIsLogin(true)}
                  className="text-gray-600 hover:text-gray-800 font-medium"
                >
                  ← Previous
                </button>

                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
                  Continue
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default Appimport; { useState } from; 'react'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [selectedGender, setSelectedGender] = useState('')

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      
      <div 
        className={`bg-white rounded-2xl shadow-xl w-full max-w-4xl flex overflow-hidden transition-all duration-500 ${
          isLogin ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        
        {/* BLUE WELCOME PANEL (moves left/right) */}
        <div className="w-1/2 bg-blue-600 text-white p-10 flex flex-col justify-center transition-all duration-500">
          <h1 className="text-4xl font-bold mb-4">Welcome to Nexacore</h1>
          <p className="text-blue-100 text-xl font-medium">
            WHERE WORKS MEETS OPPORTUNITY
          </p>
        </div>

        {/* FORM SIDE */}
        <div className="w-1/2 p-10 transition-all duration-300">
          
          {/* ========== LOGIN ========== */}
          {isLogin && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Sign In</h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mb-4">
                Sign In
              </button>

              <button className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 mb-6">
                <span>🔵</span> Sign in with Google
              </button>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <span onClick={() => setIsLogin(false)} className="text-blue-600 font-medium cursor-pointer hover:underline">
                  Sign Up
                </span>
              </p>
            </div>
          )}

          {/* ========== REGISTER ========== */}
          {!isLogin && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                <input 
                  type="date" 
                  required 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" 
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" required placeholder="+261 34 00 000 00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              {/* Gender Selection with Hover + Click */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <div className="flex gap-3">
                  {['Male', 'Female', 'Other'].map((gender) => (
                    <div
                      key={gender}
                      onClick={() => setSelectedGender(gender)}
                      className={`flex-1 border p-3 text-center rounded-lg cursor-pointer transition-all
                        ${selectedGender === gender 
                          ? 'border-blue-600 bg-blue-50 text-blue-600' 
                          : 'border-gray-300 hover:border-blue-400'}`}
                    >
                      {gender === 'Male' && '👨'} 
                      {gender === 'Female' && '👩'} 
                      {gender === 'Other' && '⚧'} {gender}
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-between items-center mt-4">
                <button 
                  onClick={() => setIsLogin(true)}
                  className="text-gray-600 hover:text-gray-800 font-medium"
                >
                  ← Previous
                </button>

                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
                  Continue
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default App