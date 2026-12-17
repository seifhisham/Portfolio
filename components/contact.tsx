"use client";

import React from "react";
import { Toaster } from "react-hot-toast";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

export default function Contact() {
  return (
    <section id="contact" className="chapter split">
      <Toaster />
      <div>
        <p className="label">04 / Contact</p>
        <h2>
          Let’s build
          <br />
          something<span>.</span>
        </h2>
        <a className="gold" href="mailto:aseif6952@gmail.com">
          aseif6952@gmail.com ↗
        </a>
      </div>
      <form
        className="contactForm"
        action={async (formData) => {
          const { data, error } = await sendEmail(formData);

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
