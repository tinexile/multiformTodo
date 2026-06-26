export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      {/* Badge */}
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 mb-6 border border-blue-100">
        Productivity Redefined
      </span>

      {/* Main Heading */}
      <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl max-w-3xl leading-tight">
        Organize your work and life, <span className="text-blue-600">finally.</span>
      </h1>

      {/* Subheading */}
      <p className="mt-6 text-lg text-gray-600 max-w-2xl leading-relaxed">
        Become focused, organized, and calm with TaskFlow. The minimalist to-do list application designed to help you smash your daily goals without the clutter.
      </p>

      {/* Action Buttons */}
      <div className="mt-10 flex items-center justify-center gap-x-4">
        <button className="px-6 h-12 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-sm shadow-blue-200">
          Get Started Free
        </button>
        <button className="px-6 h-12 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors">
          Learn More
        </button>
      </div>

      {/* Trust / Social Proof Metric Grid */}
      <div className="mt-20 grid grid-cols-3 gap-x-12 border-t border-gray-100 pt-8 max-w-xl w-full">
        <div>
          <p className="text-2xl font-bold text-gray-900">100%</p>
          <p className="text-xs text-gray-500 mt-1">Free & Secure</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">10x</p>
          <p className="text-xs text-gray-500 mt-1">More Productive</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">0ms</p>
          <p className="text-xs text-gray-500 mt-1">Lag Database</p>
        </div>
      </div>
    </div>
  );
}