"use client";

export function Mission() {
  return (
    <section
      id="mission"
      data-scroll-section
      className="relative min-h-screen flex items-center bg-gradient-to-b from-black via-indigo-950/30 to-black py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-scroll data-scroll-speed="0.7">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Mission
              </span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-300">
              <p>
                At ISA Universe, we&apos;re committed to pushing the boundaries of what&apos;s possible in digital experiences. 
                Our mission is to create innovative solutions that empower individuals and organizations to reach new heights.
              </p>
              
              <p>
                We believe in the power of technology to transform lives and create meaningful connections across the globe. 
                Through cutting-edge design, robust engineering, and a user-first approach, we&apos;re building the future of digital interaction.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/30 rounded-lg p-4">
                  <div className="text-4xl font-bold text-purple-400 mb-2">500+</div>
                  <div className="text-sm text-gray-400">Projects Delivered</div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/30 rounded-lg p-4">
                  <div className="text-4xl font-bold text-purple-400 mb-2">50K+</div>
                  <div className="text-sm text-gray-400">Happy Users</div>
                </div>
              </div>
            </div>
          </div>

          <div data-scroll data-scroll-speed="0.5" className="relative">
            <div className="relative w-full h-96 lg:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl blur-3xl opacity-30 animate-pulse" />
              
              <div className="relative h-full bg-gradient-to-br from-purple-900/40 to-indigo-900/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full animate-spin-slow" />
                    <div className="absolute inset-8 border-4 border-indigo-500/30 rounded-full animate-spin-reverse" />
                    <div className="absolute inset-16 border-4 border-purple-500/30 rounded-full animate-spin-slow" />
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-center text-sm italic">
                    &quot;Innovation distinguishes between a leader and a follower&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
