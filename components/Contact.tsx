"use client";

import { SectionLabel } from "./About";
import { GitHub } from "./icons";
import { useState } from "react";

// ✅ Replace this with your Formspree form ID after signing up at formspree.io
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeepdllw";

type FormState = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setState("success");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="section-padding">
      <div className="max-content">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">
          Let&apos;s talk.
        </h2>
        <p className="text-gray-500 text-base mb-10 max-w-lg">
          Open to new opportunities, collaborations, and interesting engineering problems.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <div className="space-y-5">
            <ContactLink href="mailto:yashskd1026@gmail.com" label="Email" value="yashskd1026@gmail.com" />
            <ContactLink
              href="https://github.com/Singhal1026"
              label="GitHub"
              value="github.com/Singhal1026"
              icon={<GitHub className="w-4 h-4" />}
            />
            <ContactLink
              href="https://www.linkedin.com/in/yash-singhal-0945b9236/"
              label="LinkedIn"
              value="linkedin.com/in/yash-singhal-0945b9236/"
            />
            <ContactLink href="tel:+919548482970" label="Phone" value="+91 95484 82970" />
          </div>

          {/* Contact form */}
          <div>
            {state === "success" ? (
              <div className="border border-gray-200 rounded-lg p-8 text-center">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-900 font-medium">Message sent!</p>
                <p className="text-gray-500 text-sm mt-1">I&apos;ll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                    Name
                  </label>
                  <input
                    id="name" name="name" type="text" required disabled={state === "submitting"}
                    className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-accent transition-colors disabled:opacity-50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email" name="email" type="email" required disabled={state === "submitting"}
                    className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-accent transition-colors disabled:opacity-50"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message" name="message" required rows={4} disabled={state === "submitting"}
                    className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none disabled:opacity-50"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                {state === "error" && (
                  <p className="text-sm text-red-500">
                    Something went wrong. Please email me directly at yashskd1026@gmail.com.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="w-full bg-gray-900 text-white text-sm font-medium py-3 rounded-md hover:bg-gray-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {state === "submitting" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href, label, value, icon,
}: {
  href: string; label: string; value: string; icon?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">{label}</p>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-accent transition-colors"
      >
        {icon}
        {value}
      </a>
    </div>
  );
}
