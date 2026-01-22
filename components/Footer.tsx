export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-gray-900 text-center">
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} Apimate. All rights reserved.
      </p>

      <p className="text-gray-500 text-xs mt-2">
        Secure. Local. Developer-first.
      </p>
    </footer>
  );
}
