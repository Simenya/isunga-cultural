"use client";

import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { experiences } from "@/data/site";

const emailConfig = {
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "qf-KTdZ1bSxQzIvIJ",
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "default_service",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_e3dkjdy"
};

export default function ReservationForm() {
  const searchParams = useSearchParams();
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const selected = searchParams.get("experience") || "";

  async function sendMail(event) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      await emailjs.sendForm(emailConfig.serviceId, emailConfig.templateId, formRef.current, { publicKey: emailConfig.publicKey });
      formRef.current.reset();
      setStatus("success");
      setMessage("Thank you! Your reservation request has been sent successfully.");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
      setMessage("Sorry, something went wrong while sending your request. Please try again or contact us directly.");
    }
  }

  return (
    <form ref={formRef} id="reservation-form" className="reservation-form" name="reservation" onSubmit={sendMail}>
      <div className="field-grid">
        <label>Full name <span>*</span><input name="fullName" type="text" autoComplete="name" required /></label>
        <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="Include country code" /></label>
        <label>Country <span>*</span><input name="country" type="text" autoComplete="country-name" required /></label>
        <label className="field-wide">Experience <span>*</span>
          <select id="activity" name="activity" defaultValue={selected} required>
            <option value="">Select an experience</option>
            {experiences.map((experience) => <option value={experience.id} key={experience.id}>{experience.cardTitle}</option>)}
          </select>
        </label>
        <label>Preferred date <span>*</span><input name="date" type="date" required /></label>
        <label>Number of guests <span>*</span>
          <select name="guests" defaultValue="" required><option value="">Select</option>{[1, 2, 3, 4, 5, "6+"].map((count) => <option value={count} key={count}>{count}</option>)}</select>
        </label>
        <label className="field-wide">Additional notes<textarea name="notes" rows="5" placeholder="Dietary preferences, accessibility needs, preferred start time, etc." /></label>
        <label>Preferred Method of contact <span>*</span>
          <select name="contactPreference" defaultValue="Email" required><option>Email</option><option>Phone (call)</option><option>Phone (WhatsApp)</option></select>
        </label>
      </div>
      <button className="submit-btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Submit"}</button>
      {message && <p className={`form-message ${status}`} role="status">{message}</p>}
    </form>
  );
}
