"use client";

export function Community() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Designer",
      image: "SC",
      content: "ISA Universe transformed how we approach digital experiences. The attention to detail is incredible.",
    },
    {
      name: "Marcus Rodriguez",
      role: "Engineering Lead",
      image: "MR",
      content: "The technical foundation is solid, and the developer experience is top-notch. Highly recommended!",
    },
    {
      name: "Emma Thompson",
      role: "Startup Founder",
      image: "ET",
      content: "Launching our product with ISA Universe was seamless. Their support team is outstanding.",
    },
  ];

  const communityStats = [
    { label: "Active Members", value: "10K+" },
    { label: "Countries", value: "50+" },
    { label: "Community Projects", value: "200+" },
  ];

  return (
    <section
      id="community"
      data-scroll-section
      className="relative min-h-screen flex items-center bg-gradient-to-b from-black via-purple-950/30 to-black py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16" data-scroll data-scroll-speed="0.8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Join Our{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Community
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Connect with innovators, creators, and visionaries from around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {communityStats.map((stat, index) => (
            <div
              key={index}
              data-scroll
              data-scroll-speed={0.6 - index * 0.1}
              className="bg-gradient-to-br from-purple-900/20 to-indigo-900/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="text-5xl font-bold text-purple-400 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-scroll data-scroll-speed="0.5">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/20 to-indigo-900/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-3">
                  {testimonial.image}
                </div>
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-gray-300 italic">&quot;{testimonial.content}&quot;</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center" data-scroll data-scroll-speed="0.4">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-black">
            <span className="relative z-10">Join the Community</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
}
