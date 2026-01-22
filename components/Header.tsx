export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0B0F14]/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">

        {/* Left */}
        <div className="flex items-center gap-3 font-mono text-sm">
          <span className="text-cyan-400">▸</span>
          <span className="font-semibold">apimate</span>
          <span className="text-gray-500">v1.0</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 text-sm">
          <span className="hidden md:block text-gray-500 font-mono">
            local-first api client
          </span>

          <a
            href="#"
            className="bg-blue-600 hover:bg-blue-500 transition px-4 py-1.5 rounded-md text-xs font-medium"
          >
            Download
          </a>
        </div>

      </div>
    </header>
  );
}
