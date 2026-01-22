export default function Footer() {
  return (
    <footer className="bg-[#0B0F14] border-t border-gray-800 py-10 px-6 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4 text-gray-500 font-mono">

        <span>
          © {new Date().getFullYear()} apimate
        </span>

        <span>
          local-first • secure • developer-first
        </span>

      </div>
    </footer>
  );
}
