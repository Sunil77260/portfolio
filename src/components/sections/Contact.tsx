"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, Linkedin, Github, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "781sunil@gmail.com",
    href: "mailto:781sunil@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7726001605",
    href: "tel:+917726001605",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "sunil-bishnoi",
    href: "https://linkedin.com/in/sunil-bishnoi-8057301b4",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Sunil77260",
    href: "https://github.com/Sunil77260",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" ref={ref} className="section-padding" style={{ background: "var(--bg-1)" }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            Let&apos;s <span className="text-gradient">Work Together</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-xl mx-auto">
            I&apos;m open to new opportunities and interesting projects. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
              Reach out directly
            </h3>
            <p className="text-[var(--text-muted)] mb-8 leading-relaxed">
              Whether you have a project in mind, want to discuss a role, or just want to say hi —
              my inbox is always open.
            </p>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border group hover:border-[var(--accent)] transition-all duration-200"
                  style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}>
                    <Icon size={17} style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-0.5">{label}</p>
                    <p className="font-medium text-sm group-hover:text-[var(--accent)] transition-colors">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-[var(--text-muted)]">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-[var(--accent)] transition-colors"
                    style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2 text-[var(--text-muted)]">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-[var(--accent)] transition-colors"
                    style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2 text-[var(--text-muted)]">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  placeholder="What is this about?"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-[var(--accent)] transition-colors"
                  style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-2 text-[var(--text-muted)]">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-[var(--accent)] transition-colors resize-none"
                  style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: sent ? "#22c55e" : "var(--accent)" }}
              >
                {sent ? (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                ) : loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
