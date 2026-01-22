const steps = [
  {
    step: "01",
    title: "Import Collection",
    description:
      "Import your existing Postman collection file directly into Apimate.",
  },
  {
    step: "02",
    title: "Organize APIs",
    description:
      "Browse folders, requests, and endpoints exactly as structured in your collection.",
  },
  {
    step: "03",
    title: "Configure Variables",
    description:
      "Manage collection, folder, and environment variables with ease.",
  },
  {
    step: "04",
    title: "Send Requests",
    description:
      "Execute APIs instantly and view responses in a clean interface.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-black">
      <h2 className="text-3xl font-bold text-center mb-12">
        How It Works
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {steps.map((item) => (
          <div
            key={item.step}
            className="text-center bg-gray-900 p-6 rounded-xl"
          >
            <div className="text-blue-500 font-bold text-xl mb-2">
              {item.step}
            </div>
            <h3 className="font-semibold mb-2">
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
