type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  {
    value: "$2B",
    label: "tracked revenue",
  },
  {
    value: "99.99%",
    label: "historical uptime",
  },
  {
    value: "2.5B",
    label: "users served",
  },
  {
    value: "60B",
    label: "API calls / month",
  },
];

export default function SLASection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Title */}
        <h2 className="mb-16 text-center text-3xl font-semibold text-gray-900 md:text-4xl">
          Adapty processes subscription revenue
          <br className="hidden md:block" />
          with the industry’s highest SLA Rate
        </h2>

        {/* Counters */}
        <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="mb-2 text-4xl font-bold text-gray-900 md:text-5xl">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
