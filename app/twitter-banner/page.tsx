"use client"

export default function TwitterBanner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
      {/* Twitter Banner 1500x500 */}
      <div
        className="w-full max-w-6xl relative overflow-hidden rounded-lg shadow-2xl"
        style={{
          aspectRatio: "1500 / 500",
        }}
      >
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#4f46e5_1px,transparent_1px)] bg-[length:40px_40px]"></div>

          {/* Glow orbs for visual interest */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Content container */}
        <div className="relative h-full flex items-center px-16 justify-between">
          {/* Left side - Text */}
          <div className="w-1/2 flex flex-col justify-center">
            <h1 className="text-6xl font-bold text-white leading-tight mb-4">
              Turn Conversations Into Conversions{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-teal-400">⚡</span>
            </h1>
            <p className="text-xl text-gray-300 font-light">
              Powered by <span className="font-semibold text-indigo-400">GPT-5</span>
            </p>
          </div>

          {/* Right side - Logo and branding */}
          <div className="w-1/2 flex flex-col items-center justify-center">
            {/* Logo with glow */}
            <div className="relative mb-8">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-teal-600 rounded-2xl blur-2xl opacity-40"></div>

              {/* Logo container */}
              <div className="relative bg-gradient-to-br from-indigo-600 to-teal-600 rounded-2xl p-8 shadow-2xl">
                <div className="text-5xl font-black text-white">C</div>
              </div>
            </div>

            {/* Website URL */}
            <div className="text-center">
              <p className="text-3xl font-bold text-white">chatcliqr</p>
              <p className="text-xl text-gray-400 font-light">.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Info text below */}
      <div className="mt-8 text-center text-gray-400 text-sm max-w-2xl">
        <p>Twitter Banner (1500×500px) - Save this image and use it as your Twitter profile banner</p>
      </div>
    </div>
  )
}
