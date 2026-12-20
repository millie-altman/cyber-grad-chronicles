import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import PolicyPage from "../components/layout/PolicyPage";

export const metadata = pageMetadata({
  title: "Refund Policy",
  description:
    "Clients can learn when a full refund is available and how refund rules differ for career services, website projects, audits, and monthly website care.",
  alternates: { canonical: "/refund-policy" },
});

export default function RefundPolicy() {
  return (
    <PolicyPage>
      <h1>Refund Policy</h1>
      <p><em>Last updated: December 20, 2026</em></p>
      <p>You can get a full refund on any service until work begins. After that, refunds depend on the service, as set out below. To ask for a refund, send a message through <Link href="/connect">cybergradchronicles.com/connect</Link> with your name and order receipt. Approved refunds go back to your original payment method within 5–10 business days.</p>
      <h2>Career services and bundles</h2>
      <p>This covers the Foundation Bundle, Career Presence Bundle, Complete Career Review, Resume Review, Resume Rewrite, LinkedIn Review, GitHub Review, Portfolio Review and Interview Prep Guide.</p>
      <ul>
        <li><strong>Before you submit your intake form:</strong> full refund, no questions asked.</li>
        <li><strong>After you submit your intake form but before delivery:</strong> 50% refund, because work on your review has started.</li>
        <li><strong>After delivery:</strong> no refund. Instead, you get one round of follow-up questions or revisions if you reply within 14 days of delivery.</li>
        <li><strong>Late delivery:</strong> if your deliverables arrive more than 5 business days after the promised turnaround, you can choose a full refund.</li>
        <li><strong>Unused purchases:</strong> if you don&apos;t submit your intake form within 6 months of purchase, contact us and we&apos;ll refund you in full.</li>
        <li><strong>Discount codes:</strong> purchases made with a discount code, including FOUNDING50, follow the same rules. Refunds are for the amount you actually paid.</li>
      </ul>
      <h2>Website and custom development projects</h2>
      <p>This covers the Cyber Portfolio Site, Website Starter, Website Pro, Website + Workflows, Website + Workflows + AI, and custom AI, automation and web application projects quoted after a scoping call.</p>
      <ul>
        <li><strong>Before the kickoff call:</strong> full refund of anything you&apos;ve paid.</li>
        <li><strong>After kickoff:</strong> the deposit (50% for invoiced projects), or 50% of the price for the Cyber Portfolio Site and Website Starter, is non-refundable. It covers planning, design and build time already committed to your project.</li>
        <li><strong>If you cancel mid-project:</strong> you keep everything completed up to that point. No further payment is due, unless the site was already launch-ready when you cancelled. In that case the final 50% is still owed.</li>
        <li><strong>After launch and final payment:</strong> no refund. Bugs reported within 30 days of launch are fixed free of charge.</li>
        <li><strong>If we can&apos;t deliver:</strong> if Cyber Grad Chronicles can&apos;t complete your project as scoped, you get a refund of the payments for the undelivered work.</li>
      </ul>
      <h2>Add-ons and audits</h2>
      <p>This covers the Workflow Automation Add-on, AI Assistant Add-on, and Website Security &amp; SEO Audit.</p>
      <ul>
        <li><strong>Before work begins:</strong> full refund.</li>
        <li><strong>After work begins:</strong> no refund, but we&apos;ll fix anything that doesn&apos;t work as described.</li>
      </ul>
      <h2>Website Care Plan (monthly subscription)</h2>
      <ul>
        <li>You can cancel any time from the <a href="https://billing.stripe.com/p/login/3cIcN778S2YT2is0cg2B200">customer portal</a>.</li>
        <li>Cancelling stops future charges. Your plan stays active until the end of the period you&apos;ve already paid for.</li>
        <li>Past months aren&apos;t refunded, and partial months aren&apos;t prorated.</li>
        <li>If you&apos;re charged after cancelling, contact us and we&apos;ll refund that charge in full.</li>
      </ul>
      <h2>Disputes and chargebacks</h2>
      <p>Please contact us before disputing a charge with your bank. Most problems can be fixed in a day or two. Opening a chargeback pauses any work in progress until it&apos;s resolved.</p>
    </PolicyPage>
  );
}
