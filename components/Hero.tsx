export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
        A Secure, Mobile-First API Client
      </h1>

      <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
        Import Postman collections and manage APIs directly on your device.
        No cloud sync. No server storage.
      </p>

      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <span className="text-sm text-gray-400">🔐 100% local storage</span>
        <span className="text-sm text-gray-400">📦 Postman compatible</span>
        <span className="text-sm text-gray-400">🚀 Built for developers</span>
      </div>

      <a
        href="#"
        className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-medium transition"
      >
        Get it on Google Play
      </a>
    </section>
  );
}
