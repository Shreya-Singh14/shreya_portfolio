export default function Stats() {
  const stats = [
    {
      value: "13,000+",
      label: "Users Served",
    },
    {
      value: "500+",
      label: "Vendors Supported",
    },
    {
      value: "1,000+",
      label: "Officers Managed",
    },
    {
      value: "2+",
      label: "Years Experience",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-gray-900 rounded-xl p-6 text-center"
          >
            <h3 className="text-3xl font-bold text-blue-500">
              {stat.value}
            </h3>

            <p className="mt-2 text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}