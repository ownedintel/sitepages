import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Terms of Use | Agile Intelligency",
  description: "Terms of use for agileintelligency.com.",
};

export default function TermsPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
          <div>
            <p className="flex items-baseline gap-3 text-eyebrow font-medium uppercase text-teal-ink reveal">
              <span aria-hidden className="h-px w-6 shrink-0 translate-y-[calc(0.5px-0.365em)] bg-teal" />
              Terms
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink mt-5 reveal reveal-delay-1">Terms of use</h1>
            <p className="mt-4 text-sm text-slate reveal reveal-delay-2">Last updated November 21, 2026</p>
          </div>

          <article className="prose-sigmoidal mt-16 max-w-3xl space-y-8 reveal reveal-delay-2">
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              Welcome to https://agileintelligency.com/ (&ldquo;Site&rdquo;, &ldquo;Sites&rdquo;), operated by Agile Intelligency, a trade name of MindScale, LLC. MindScale, LLC and its affiliates (&ldquo;Agile Intelligency&rdquo;, &ldquo;our&rdquo; or &ldquo;we&rdquo;) provides its content on its websites that post a link to this Terms of Use subject to the following terms and conditions (the &ldquo;Terms&rdquo;). We may periodically change the Terms without prior notice, so please check back from time to time.
            </p>

            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              MindScale, LLC<br />
              4539 N 22nd St, Ste R, Phoenix, AZ 85016, United States<br />
              <a href="mailto:legal@agileintelligency.com" className="text-teal-ink hover:text-teal">legal@agileintelligency.com</a>
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">1. Copyrights</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              All content and functionality on the Site, including text, graphics, logos, icons, images, and videos and the selection and arrangement thereof, in addition to any concepts, know-how, tools, frameworks, software, applications or other technology, algorithms, models, processes, and industry perspectives underlying or embedded in the preceding, along with any enhancements to or derivative works thereof (the &ldquo;Site Content&rdquo;) may be a part of the exclusive property of Agile Intelligency or its licensors and, to the extent applicable, is protected by international copyright laws.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">2. Trademarks</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              The trademarks, service marks, designs, and logos (collectively, the &ldquo;Trademarks&rdquo;) displayed on the Site are the registered and unregistered Trademarks of Agile Intelligency and its licensors. You agree that, except as expressly permitted by us or by our licensors, you will not refer to or attribute any information to Agile Intelligency or its licensors in any public medium for advertising or promotion purposes.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">3. Use of site content</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              Agile Intelligency hereby grants you a limited, non-exclusive, non-transferable, revocable license for the term hereof to access and download, display, and print one copy of the Site Content on any single computer solely for your internal, business use, provided that you do not modify the Site Content in any way, that you retain all copyright and other proprietary notices displayed on the Site Content, and that you otherwise comply with these Terms of use.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">4. User postings</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              You acknowledge and agree that Agile Intelligency shall own and have the unrestricted right to use, publish, and otherwise exploit any and all information that you post or otherwise publish on the Site in postings, forums or message boards, questionnaire, survey responses, and otherwise.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">5. Disclaimers</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              THE CONTENT AND FUNCTIONALITY ON THE SITE ARE PROVIDED WITH THE UNDERSTANDING THAT AGILE INTELLIGENCY IS NOT HEREIN ENGAGED IN RENDERING PROFESSIONAL ADVICE OR SERVICES TO YOU. ALL CONTENT AND FUNCTIONALITY ON THE SITE ARE PROVIDED &ldquo;AS IS&rdquo; WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">6. Indemnification</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              You hereby indemnify, defend, and hold harmless Agile Intelligency and all of its predecessors, successors, parents, subsidiaries, affiliates, officers, directors, shareholders, investors, employees, agents, representatives, and attorneys from and against any and all liability, expenses, costs, or other losses incurred in connection to any claims arising out of your use of the Site.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">7. Third-party websites &amp; Providers</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              We may provide links to third-party websites, and some of the content appearing to be on this Site is in fact supplied, supported, or provided directly or indirectly by third parties. Agile Intelligency has no responsibility for these third-party websites.
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">8. Decision Model Demo</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              The Decision Model Demo (&ldquo;Demo&rdquo;) at <a href="/demo" className="text-teal-ink hover:text-teal">/demo</a> is provided for informational and evaluation purposes only. By using the Demo you agree to the following additional terms:
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              <strong>Acceptable use.</strong> You will not submit unlawful, harmful, or abusive content; personal data about other people without their consent; or automated or scripted requests (scraping). You will not attempt to circumvent rate limits or security controls.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              <strong>No warranty.</strong> The Demo&apos;s results are generated by a third-party AI model and are provided &ldquo;as is&rdquo; without warranty of any kind. Results may be inaccurate, incomplete, or biased. Do not rely on them for decisions about individuals (hiring, credit, insurance, etc.) or for any high-stakes purpose.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              <strong>Third-party services.</strong> The Demo sends your input to Vercel (AI Gateway) and Perplexity (model provider). Your use is also subject to their terms of service and usage policies.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              <strong>Availability.</strong> The Demo runs on a free-tier credit. It may be paused or unavailable at any time without notice. We do not guarantee uptime or response times.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              <strong>Content you submit.</strong> If you opt in to content logging, you grant us a limited licence to store and use the submitted text solely to improve the Demo, for the retention period stated in our <a href="/privacy" className="text-teal-ink hover:text-teal">Privacy Policy</a>. You may revoke this at any time by deleting your request.
            </p>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              <strong>Children.</strong> The Demo is not intended for use by anyone under the age of 13 (or 16 in some EU countries).
            </p>

            <h2 className="font-display text-h3 text-ink pt-4">9. Governing law</h2>
            <p className="text-[1.0625rem] leading-[1.7] text-ink/80">
              These Terms of use are governed by applicable law. Any matters not regulated by this Terms of use shall be regulated by the relevant provisions of the applicable law.
            </p>
          </article>
        </div>
      </section>
    </PageLayout>
  );
}
