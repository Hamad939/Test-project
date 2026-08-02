import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // Replace with your actual submit logic (API route, Formspree, etc.)
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section className="bg-mesh rounded-3xl border border-[var(--color-line)] bg-[var(--color-panel)] px-6 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-xl">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Get in touch
        </p>
        <h2 className="font-brand mb-3 text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
          Contact us
        </h2>
        <p className="mb-10 text-[15px] leading-relaxed text-[var(--color-muted)]">
          Have a question or a project in mind? Send a message and we'll get
          back to you shortly.
        </p>

        <form onSubmit={handleSubmit} className="fade-up space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
            >
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us a little about what you need..."
              className="w-full resize-none rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
            />
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="cursor-pointer rounded-full bg-[var(--color-accent-strong)] px-8 py-3 text-sm font-semibold tracking-wide text-[var(--color-cream)] transition hover:bg-[var(--color-accent)] disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "sent" && (
              <span className="text-sm text-[var(--color-accent-strong)]">
                Thanks — we'll be in touch soon.
              </span>
            )}
            {status === "error" && (
              <span className="text-sm text-red-500">
                Something went wrong. Please try again.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
