import { pageMetadata } from "@/app/pageMetadata";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import RequestForm from "./RequestForm";
import "./connect.css";

export const metadata = pageMetadata({
  title: "Connect",
  description:
    "Have a career question or a website project in mind? Learn how to contact Millie, describe the help you need, and suggest a time for a free call.",
  alternates: { canonical: "/connect" },
});

export default function ConnectPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell request-page">
        <h1>Connect</h1>
        <p>Tell me what you need and suggest a time for a free call.</p>
        <RequestForm subject="New Call Request">
          <label>What&apos;s this about?
            <select name="topic" required defaultValue="">
              <option value="" disabled>Select a topic</option>
              <option>Career review</option>
              <option>Website project</option>
              <option>AI application or automation</option>
              <option>General question</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <div className="request-pair">
            <label>Preferred date<input type="date" name="preferred_date" required /></label>
            <label>Preferred time
              <select name="preferred_time" required defaultValue="">
                <option value="" disabled>Select a time</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </label>
          </div>
          <label>Time zone<input name="time_zone" placeholder="e.g. Central Time or Europe/Berlin" required /></label>
        </RequestForm>
      </main>
      <Footer />
    </>
  );
}
