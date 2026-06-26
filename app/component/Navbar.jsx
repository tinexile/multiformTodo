import Link from 'next/link';

export default function Navbar() {
  const navLinks = [{ name: "Home", href: "/" }, {name:"EnterTodo", href:"/todoform"}, {name:"Todos", href:"/todolist"}];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left Side: Logo */}
          <div className="shrink-0 flex items-center">
            <span className="text-xl font-bold tracking-tight text-gray-900 cursor-pointer">
              Task<span className="text-blue-600">Flow</span>
            </span>
          </div>

          {/* Right Side: Navigation Links & Sign In */}
          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
              >
                {link.name}
              </Link>
            ))}

            <button className="inline-flex items-center justify-center px-4 h-9 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
