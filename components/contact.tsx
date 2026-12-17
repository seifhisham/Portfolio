"use client";

import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast, { Toaster } from "react-hot-toast";

export default function Contact() {
  return (
    <section id="contact" className="chapter split">
      <Toaster />
      <div>
        <div className="kicker">Contact</div>
        <h2>Get in touch.</h2>
        <a href="mailto:aseif6952@gmail.com">aseif6952@gmail.com ↗</a>
      </div>
      <form
        className="contactForm"
        action={async (formData) => {
          const { error } = await sendEmail(formData);

          if (error) {
            toast.error(error);
            return;
          }

          toast.success("Email sent successfully!");
        }}
      >
        <input
          aria-label="Your email"
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder="Your email"
        />
        <textarea
          aria-label="Your message"
          name="message"
          placeholder="Your message"
          required
          maxLength={5000}
        />
        <SubmitBtn />
      </form>
    </section>
  );
}
