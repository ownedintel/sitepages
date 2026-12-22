"use client";

import { useState, useEffect, FormEvent } from "react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const tabs = [
  { id: "schedule", label: "Schedule a Consultation" },
  { id: "email", label: "Send an Email" },
] as const;

type FormStatus = "idle" | "sending" | "sent" | "error";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"schedule" | "email">("schedule");
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "New inquiry from agileintelligency.com",
          from_name: "Agile Intelligency Website",
          name: formData.get("name"),
          email: formData.get("email"),
          company: formData.get("company"),
          message: formData.get("message"),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setFormStatus("sent");
        form.reset();
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <PageLayout>
      <PageHero
        eyebrow="Contact"
        title="Contact Us"
        description="Get in touch to discuss your AI needs."
      />

      <section className="pb-20 lg:pb-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          {/* Tab toggles */}
          <div className="flex gap-4 reveal">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`border px-6 py-3 text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "border-teal bg-deep-teal text-cream"
                    : "border-ink/10 bg-paper text-ink/70 hover:border-teal/40 hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="mt-10 reveal reveal-delay-1">
            <div
              className="calendly-inline-widget w-full"
              style={{ minHeight: "800px", height: "calc(80vh - 160px)", display: activeTab === "schedule" ? "block" : "none" }}
              data-url="https://calendly.com/vankaumnii?hide_gdpr_banner=1"
            />
            {activeTab === "email" && (
              <div className="border border-ink/10 bg-paper p-8 sm:p-12">
                {formStatus === "sent" ? (
                  <div className="mx-auto max-w-[640px] text-center py-12">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 mb-4">
                      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-teal">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="font-display text-h3 text-ink">Message sent</h3>
                    <p className="mt-3 text-[0.95rem] text-ink/60">
                      Thank you for reaching out. We typically respond within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormStatus("idle")}
                      className="mt-6 text-sm font-medium text-teal-ink hover:text-teal transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mx-auto max-w-[640px] space-y-6"
                  >
                    {/* Honeypot for spam prevention */}
                    <input type="checkbox" name="botcheck" className="hidden" />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-ink/80">Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          disabled={formStatus === "sending"}
                          className="mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal disabled:opacity-50"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-ink/80">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          disabled={formStatus === "sending"}
                          className="mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal disabled:opacity-50"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-ink/80">Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        disabled={formStatus === "sending"}
                        className="mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal disabled:opacity-50"
                        placeholder="Company name"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-ink/80">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        disabled={formStatus === "sending"}
                        className="mt-2 w-full resize-y border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal disabled:opacity-50"
                        placeholder="Tell us about your use case or what you'd like to discuss"
                      />
                    </div>

                    {formStatus === "error" && (
                      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        Something went wrong. Please try again or email us directly at{" "}
                        <a href="mailto:vlad@agileintelligency.com" className="underline">vlad@agileintelligency.com</a>.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={formStatus === "sending"}
                      className="inline-flex items-center gap-2 bg-deep-teal px-8 py-3.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-deep-teal/90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formStatus === "sending" ? "Sending..." : "Send message"}
                      {formStatus !== "sending" && (
                        <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>

                    <p className="text-sm text-slate">We typically respond within one business day.</p>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
