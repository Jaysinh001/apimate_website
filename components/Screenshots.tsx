const screenshots = [
  { title: "collections.json" },
  { title: "request-editor.ts" },
  { title: "variables.env" },
  { title: "response-viewer.log" },
];

export default function ScreenshotsRail() {
  return (
    <section className="bg-[#0B0F14] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-10">
          Interface Preview
        </h2>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {screenshots.map((item, index) => (
            <div
              key={index}
              className="min-w-[260px] bg-[#111827] border border-gray-800 rounded-xl overflow-hidden"
            >
              <div className="bg-[#0B0F14] border-b border-gray-800 px-4 py-2 text-xs font-mono text-gray-400">
                {item.title}
              </div>

              <div className="aspect-[9/19] flex items-center justify-center text-gray-600 text-sm">
                Screenshot
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
