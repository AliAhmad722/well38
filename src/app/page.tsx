// src/app/mustang/page.tsx

export default function MustangPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Car Image */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80"
            alt="Ford Mustang"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Car Details */}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
            Ford Mustang GT
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            The Ford Mustang GT is a legendary muscle car combining iconic design
            with modern technology. Powered by a roaring V8 engine, it delivers
            unmatched performance and thrill for car enthusiasts.
          </p>

          {/* Specifications */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md">
              <h3 className="font-semibold text-gray-700">Engine</h3>
              <p className="text-gray-600">5.0L V8</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md">
              <h3 className="font-semibold text-gray-700">Horsepower</h3>
              <p className="text-gray-600">450 hp</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md">
              <h3 className="font-semibold text-gray-700">0-60 mph</h3>
              <p className="text-gray-600">4.2 seconds</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md">
              <h3 className="font-semibold text-gray-700">Top Speed</h3>
              <p className="text-gray-600">155 mph</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition">
              Book a Test Drive
            </button>
            <button className="px-6 py-3 rounded-lg bg-gray-200 text-gray-700 font-semibold shadow hover:bg-gray-300 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Extra Section */}
      <section className="max-w-6xl mx-auto mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Why Choose Mustang?</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          From its unmistakable growl to its aggressive stance, the Mustang GT
          stands as a symbol of power and freedom. With modern infotainment,
          advanced safety features, and track-ready performance, it is built for
          those who crave excitement.
        </p>
      </section>
    </main>
  );
}
