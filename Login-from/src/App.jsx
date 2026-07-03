function App() {
  return (
    <>
      <div className="min-h-screen bg-[url('/bg-login-img.avif')] bg-cover bg-center flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 w-full max-w-md bg-black/50 backdrop-blur-md border border-white/10 shadow-2xl px-8 py-10 text-white">
          <h1 className="text-4xl font-bold text-center mb-10">Login Form</h1>

          <div className="space-y-4">
            <div className="flex items-center bg-white h-12 px-3">
              <span className="text-gray-700 mr-3">👤</span>
              <input
                type="text"
                placeholder="Email or Phone"
                className="w-full outline-none text-black placeholder-gray-500 bg-transparent"
              />
            </div>

            <div className="flex items-center bg-white h-12 px-3">
              <span className="text-gray-700 mr-3">🔒</span>
              <input
                type="password"
                placeholder="Password"
                className="w-full outline-none text-black placeholder-gray-500 bg-transparent"
              />
            </div>

            <div className="text-sm font-medium cursor-pointer hover:underline">
              Forgot Password?
            </div>

            <button className="w-full h-12 bg-sky-500 hover:bg-sky-600 font-bold text-lg transition">
              LOGIN
            </button>

            <div className="text-center text-sm mt-4">Or login with</div>

            <div className="flex gap-3">
              <button className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center gap-2 font-semibold">
                <span>f</span> Facebook
              </button>
              <button className="flex-1 h-11 bg-pink-600 hover:bg-pink-700 transition flex items-center justify-center gap-2 font-semibold">
                <span>◎</span> Instagram
              </button>
            </div>

            <div className="text-center text-sm mt-4">
              Don&apos;t have account?{" "}
              <span className="text-sky-400 cursor-pointer">Signup Now</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
