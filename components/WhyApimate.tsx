const features = [
  {
    title: "Privacy-First Storage",
    description:
      "All API data is stored locally on your device. Apimate never uploads your collections or requests.",
  },
  {
    title: "Postman Collection Import",
    description:
      "Reuse your existing Postman collections with full folder and request structure.",
  },
  {
    title: "Fast & Lightweight",
    description:
      "No accounts, no sync delays, no clutter. Just import and send requests.",
  },
  {
    title: "Future Compatibility",
    description:
      "Thunder Client and Insomnia support coming soon.",
  },
];

export default function WhyApimate() {
  return (
    <section className="py-20 px-6 bg-gray-900">
      <h2 className="text-3xl font-bold text-center text-white mb-12">
        Why Apimate
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-md"
          >
            <h3 className="text-lg font-semibold text-white mb-3">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
