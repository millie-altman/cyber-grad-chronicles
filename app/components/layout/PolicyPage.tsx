import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./policy.css";

export default function PolicyPage({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="policy-page">{children}</main>
      <Footer />
    </>
  );
}
