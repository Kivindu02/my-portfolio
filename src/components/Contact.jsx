import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Github, Linkedin, MapPin, Send } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const MY_EMAIL = "manusha.rajamanukula@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill in all required fields.");
      return;
    }

    if (!form.email.includes("@")) {
      setStatus("Please enter a valid email.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || `New message from ${form.name}`,
          message: form.message,
          to_email: MY_EMAIL
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });

    } catch (error) {
      console.error(error);
      setStatus("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader eyebrow="Contact" title="Let's work together" />

        <p className="text-center text-gray-600 max-w-xl mx-auto mt-4 text-sm sm:text-base">
          Open to opportunities in DevOps, Cloud, and Software Engineering. Feel free to reach out!
        </p>

        <div className="mt-10 sm:mt-12">

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8 space-y-4"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
              Send me a message
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name *"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email *"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Your message *"
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {status && (
              <p className="text-sm text-center text-blue-600">
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-medium hover:opacity-90 transition"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}