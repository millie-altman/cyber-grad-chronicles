import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import PolicyPage from "../components/layout/PolicyPage";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Site visitors and clients can learn how purchases, project responsibilities, confidentiality, AI use, and intellectual property are handled across services.",
  alternates: { canonical: "/terms" },
});

export default function TermsofService() {
  return (
    <PolicyPage>
      <h1>Terms of Service</h1>
      <p><em>Last updated: December 20, 2026</em></p>
      <p>These terms apply to every purchase from Cyber Grad Chronicles and to use of cybergradchronicles.com. By buying a service, you agree to them.</p>
      <h2>1. Who we are</h2>
      <p>Cyber Grad Chronicles is operated by Millie Altman &amp; Cyber Grad Chronicles LLC, based in Wisconsin, USA. Contact us through <Link href="/connect">cybergradchronicles.com/connect</Link>.</p>
      <h2>2. Services and pricing</h2>
      <p>Services, prices and what&apos;s included are listed on the <Link href="/services">Services page</Link>. Prices are in US dollars. Payments are processed securely by Stripe, and we never see or store your full card details. Prices can change, but the price you paid at checkout is the price you pay.</p>
      <h2>3. How career services work</h2>
      <ul>
        <li>After purchase, you complete the <Link href="/intake">intake form</Link> with your target role and documents.</li>
        <li>Written deliverables are emailed within 10 business days of a complete intake form.</li>
        <li>Each review covers one target role. Reviewing for a different role is a separate purchase.</li>
        <li>Reviews are written guidance. They don&apos;t include a live call unless the service says so.</li>
        <li><strong>Changes after you submit:</strong> small corrections, like a fixed date or an updated link, are accepted any time before delivery. Major changes after work begins, such as a different target role, may need extra time or a separate purchase.</li>
        <li><strong>Follow-up:</strong> you can send one round of follow-up questions or revision requests within 14 days of delivery.</li>
        <li><strong>Rush requests:</strong> rush delivery isn&apos;t a standard option. If you have a deadline sooner than the turnaround, ask through the Connect page before buying.</li>
        <li><strong>Clients outside the US:</strong> career services are available internationally. Prices are in US dollars, and you&apos;re responsible for any currency conversion or bank fees.</li>
      </ul>
      <h2>4. How website and custom development projects work</h2>
      <p>This section covers the website packages and custom work quoted after a scoping call, including AI assistants, automations and web applications. Projects for clients outside the US start with a free call to confirm fit.</p>
      <ul>
        <li><strong>Scope:</strong> each project is defined by the package you buy and a written scope agreed at kickoff. Work outside that scope is quoted separately before it starts.</li>
        <li><strong>Payment:</strong> the Cyber Portfolio Site and Website Starter are paid at checkout. Website Pro, both Workflows packages and custom projects are invoiced through Stripe as a 50% deposit to begin and 50% at launch. Invoices are due within 7 days.</li>
        <li><strong>Revisions:</strong> each package and custom project includes 2 rounds of revisions. Additional rounds are billed at $50/hr.</li>
        <li><strong>Bug fixes:</strong> bugs reported within 30 days of launch are fixed free of charge.</li>
        <li><strong>AI features:</strong> projects with AI include a written threat model and setup notes. AI features don&apos;t get privileged actions, like sending, deleting or spending, without a human approval step unless you request it in writing. AI accounts and API keys are set up in your name, so you keep control of usage and cost.</li>
        <li><strong>Your content:</strong> you provide text, images, logos and account access on time. Delays on your side move the timeline.</li>
        <li><strong>Third-party costs:</strong> domain names, hosting above free tiers, paid plugins, email services and AI API usage are paid by you, directly to those providers, unless agreed otherwise in writing.</li>
        <li><strong>Ownership:</strong> once you&apos;ve paid in full, the finished website and its content are yours. Cyber Grad Chronicles keeps the right to reuse its own general code, templates and tools, and may show your site in its portfolio unless you opt out in writing.</li>
      </ul>
      <h2>5. Website Care Plan</h2>
      <p>The Care Plan renews monthly until you cancel. It includes the items listed on the Services page, with up to 1 hour of small edits per month. Unused hours don&apos;t roll over. You can cancel any time through the <a href="https://billing.stripe.com/p/login/3cIcN778S2YT2is0cg2B200">customer portal</a>.</p>
      <h2>6. No job guarantee</h2>
      <p>Career services improve how you present your experience. They don&apos;t guarantee interviews, job offers or a particular salary, because hiring decisions are outside our control.</p>
      <h2>7. Your responsibilities</h2>
      <p>You agree to give accurate information, and to only share documents and materials you have the right to share. Resumes and profiles you submit must describe your real experience.</p>
      <h2>8. Confidentiality, privacy and AI use</h2>
      <ul>
        <li>Your resume, profiles and project details are kept confidential. They&apos;re used only to deliver your service.</li>
        <li>Client files are deleted 12 months after delivery, or sooner on request.</li>
        <li>We never use your materials, name or results in content, on stream, or as a testimonial without your written permission. Anything shared with permission is anonymized.</li>
        <li>Cyber Grad Chronicles may use AI tools that run locally on our own computers to help draft feedback. Your documents aren&apos;t sent to outside AI services without your consent, and every deliverable is reviewed and finalized by Millie.</li>
      </ul>
      <h2>9. Intellectual property</h2>
      <p>Website content, articles, research, templates and tools on cybergradchronicles.com belong to Cyber Grad Chronicles. Deliverables written for you, like your rewritten resume, are yours to use however you like.</p>
      <h2>10. Limitation of liability</h2>
      <p>Services are provided as described and in good faith. To the extent the law allows, Cyber Grad Chronicles&apos; total liability for any claim is limited to the amount you paid for the service in question. We&apos;re not liable for indirect losses, such as lost job opportunities or lost business revenue.</p>
      <h2>11. Governing law</h2>
      <p>These terms are governed by the laws of the State of Wisconsin, USA. Before any formal dispute, both sides agree to try to resolve the issue informally first.</p>
      <h2>12. Changes to these terms</h2>
      <p>We may update these terms. The version in effect when you purchased applies to that purchase.</p>
      <h2>13. Contact</h2>
      <p>Questions about these terms or the refund policy: <Link href="/connect">cybergradchronicles.com/connect</Link>.</p>
    </PolicyPage>
  );
}
