const guarantees = [
  "No cloud sync or remote storage",
  "No background telemetry",
  "No credential forwarding",
  "No request inspection",
  "No account or login required",
];

export default function SecurityZone() {
  return (
    <section className="bg-[#0B0F14] py-24 px-6">
      <div className="max-w-5xl mx-auto border border-gray-800 rounded-2xl p-10 bg-[#111827]">

        <h2 className="text-2xl font-bold mb-4">
          Security Model
        </h2>

        <p className="text-gray-400 mb-8 max-w-3xl">
          Apimate follows a strict local-first execution model.
          API data never leaves your device and is never processed
          by external services.
        </p>

        <ul className="grid md:grid-cols-2 gap-4 font-mono text-sm">
          {guarantees.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-gray-300"
            >
              <span className="text-cyan-400">✓</span>
              {item}
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
