const Contact = () => {
  return (
    <section id="contact" className="py-24">

      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10 text-center">
          Contact Me
        </h2>

        <form className="space-y-4 glass-card p-8 rounded-xl">

          <input
            className="w-full p-3 rounded bg-gray-100"
            placeholder="Name"
          />

          <input
            className="w-full p-3 rounded bg-gray-100"
            placeholder="Email"
          />

          <textarea
            className="w-full p-3 rounded bg-gray-100"
            placeholder="Message"
          />

          <button className="bg-primary text-white px-6 py-3 rounded-xl w-full">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;