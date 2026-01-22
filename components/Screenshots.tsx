const screenshots = [
  {
    title: "Import Collections",
    image: "/screenshots/import.png",
  },
  {
    title: "API Collections",
    image: "/screenshots/collections.png",
  },
  {
    title: "Request Editor",
    image: "/screenshots/request.png",
  },
  {
    title: "Variables Management",
    image: "/screenshots/variables.png",
  },
];

export default function Screenshots() {
  return (
    <section className="py-20 px-6 bg-black">
      <h2 className="text-3xl font-bold text-center mb-12">
        App Preview
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {screenshots.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-xl overflow-hidden"
          >
            <div className="aspect-[9/19] bg-gray-800 flex items-center justify-center">
              <span className="text-gray-500 text-sm">
                Screenshot
              </span>
            </div>
            <p className="text-center text-sm text-gray-400 py-3">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
