"use client";

import { useState, useEffect } from "react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const tabs = [
  { id: "schedule", label: "Schedule a Consultation" },
  { id: "email", label: "Send an Email" },
] as const;

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"schedule" | "email">("schedule");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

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
                <form
                  action="https://formsubmit.co/vlad@agileintelligency.com"
                  method="POST"
                  className="mx-auto max-w-[640px] space-y-6"
                >
                  {/* FormSubmit config */}
                  <input type="hidden" name="_subject" value="New inquiry from agileintelligency.com" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_next" value="https://agileintelligency.com/contact-us?sent=true" />
                  <input type="text" name="_honey" className="hidden" />

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-ink/80">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal"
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
                        className="mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal"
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
                      className="mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal"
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
                      className="mt-2 w-full resize-y border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal"
                      placeholder="Tell us about your use case or what you'd like to discuss"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-deep-teal px-8 py-3.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-deep-teal/90"
                  >
                    Send message
                    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <p className="text-sm text-slate">We typically respond within one business day.</p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
