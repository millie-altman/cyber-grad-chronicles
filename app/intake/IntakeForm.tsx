import Link from "next/link";
import RequestForm from "../connect/RequestForm";
import { serviceNames } from "../services/offerings";

export default function IntakeForm() {
  return (
    <RequestForm subject="New Intake">
      <label>Service purchased
        <select name="service" defaultValue="" required>
          <option value="" disabled>Select your service</option>
          {serviceNames.map(service => <option key={service}>{service}</option>)}
        </select>
      </label>
      <label>Target role<input name="target_role" required /></label>
      <label>Resume link
        <input name="resume_link" type="url" placeholder="Google Drive or Dropbox share link" required
          pattern="https://(drive\.google\.com|docs\.google\.com|([a-zA-Z0-9]+\.)?dropbox\.com)/.+"
          title="Use a Google Drive, Google Docs or Dropbox share link." />
        <small>Use a Google Drive or Dropbox link with viewing access.</small>
      </label>
      <label>LinkedIn URL<input name="linkedin_url" type="url" required /></label>
      <label>GitHub URL (optional)<input name="github_url" type="url" /></label>
      <label>Portfolio URL (optional)<input name="portfolio_url" type="url" /></label>
      <label>Anything else I should know? (optional)<textarea name="additional_context" rows={4} /></label>
      <div className="request-agreement">
        <input id="terms" type="checkbox" name="terms_agree" value="Agreed" required />
        <span><label htmlFor="terms">I agree to the terms and refund policy.</label>{" "}
          <Link href="/terms" target="_blank" rel="noopener noreferrer">Terms</Link>
          {" · "}<Link href="/refund-policy" target="_blank" rel="noopener noreferrer">Refund policy</Link>
        </span>
      </div>
    </RequestForm>
  );
}
