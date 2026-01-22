export default function SecurityPrivacy() {
  return (
    <section className="py-20 px-6 bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10">
        Security & Privacy
      </h2>

      <div className="max-w-4xl mx-auto text-center space-y-6">
        <p className="text-gray-300">
          Apimate is designed with a strict local-first philosophy.
        </p>

        <ul className="text-gray-400 space-y-3">
          <li>🔐 No cloud sync or server storage</li>
          <li>📵 No login or account required</li>
          <li>🧾 No request or response logging</li>
          <li>📦 API collections stay on your device</li>
        </ul>

        <p className="text-gray-300">
          Your API data never leaves your device — period.
        </p>
      </div>
    </section>
  );
}
