export default function Pricing() {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center mb-8">Pricing</h2>
      <div className="flex justify-center space-x-4">
        <div className="border p-4 rounded">
          <h3>Free</h3>
          <p>$0</p>
        </div>
        <div className="border p-4 rounded">
          <h3>Pro</h3>
          <p>$10/month</p>
        </div>
      </div>
    </section>
  );
}