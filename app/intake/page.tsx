import { pageMetadata } from "@/app/pageMetadata";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import IntakeForm from "./IntakeForm";
import "../connect/connect.css";

export const metadata = pageMetadata({
  title: "Service Intake",
  description:
    "Already purchased a service? Learn which email address to use and how to share links that Millie can open without a password to begin reviewing your materials.",
  alternates: { canonical: "/intake" },
  robots: { index: false, follow: false },
});

export default function IntakePage() {
  return (
    <>
      <Navbar />
      <main className="page-shell request-page">
        <h1>Service intake</h1>
        <p>Use the email from your purchase and share links I can open without a password.</p>
        <IntakeForm />
      </main>
      <Footer />
    </>
  );
}
