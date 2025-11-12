import React from "react";

function ContactForm() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-content mx-auto px-6 text-center">
        <h2 className="text-4xl font-heading text-gray-900 mb-6">
          Get in Touch
        </h2>
        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
          Have a question or ready to start your kitchen project? Send us a
          message — we’d love to hear from you.
        </p>

        <form
          action="https://formspree.io/f/your_form_id"
          method="POST"
          className="max-w-2xl mx-auto grid gap-6 text-left"
        >
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Message
            </label>
            <textarea
              name="message"
              required
              placeholder="Enter your query/request"
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-primary text-white font-medium py-3 px-8 rounded-lg hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
