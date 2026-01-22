export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-lg">
          Apimate
        </span>

        <a
          href="#"
          className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-md text-sm"
        >
          Download
        </a>
      </div>
    </header>
  );
}
