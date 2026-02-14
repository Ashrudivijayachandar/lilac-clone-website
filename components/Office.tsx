export default function Office() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-light text-center mb-8 text-[#3D4F3D]">
          Our Office
        </h2>

        <p className="text-center text-lg text-[#3D4F3D] mb-16 max-w-3xl mx-auto leading-relaxed">
          Located in the heart of Santa Monica, my office is a quiet, private space designed to feel calm and grounding. With natural light and a comfortable, uncluttered environment, clients often share that the space itself helps them feel more at ease when they arrive.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <img
            src="/images/office1.jpg"
            alt="Therapy office in Santa Monica"
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
          <img
            src="/images/office2.jpg"
            alt="Comfortable therapy space"
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-[#3D4F3D] mb-2">
            <strong>123th Street 45 W, Santa Monica, CA 90401</strong>
          </p>
          <p className="text-lg text-[#3D4F3D]">
            In-person and secure telehealth sessions available throughout California
          </p>
        </div>

      </div>
    </section>
  );
}
