import type { Metadata } from "next";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import IntakeForm from "./IntakeForm";
import "../connect/connect.css";

export const metadata: Metadata = {
  title: "Service Intake",
  alternates: { canonical: "/intake" },
  robots: { index: false, follow: false },
};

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
