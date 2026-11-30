"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/data/site";

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: site.location, href: undefined },
];

export function Contact() {
  return (
    <SectionShell
      id="contact"
      kicker="Contact"
      title={
        <>
          Let&apos;s <span className="text-gradient">talk</span>
        </>
      }
      subtitle="Have a project, a role, or an idea worth exploring? Drop me a message."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="card lg:col-span-2 p-8"
        >
          <h3 className="display text-xl font-semibold text-cloud">Get in touch</h3>
          <p className="mt-2 text-sm leading-relaxed text-cloud-soft">
            I&apos;m open to AI/LLM engineering and software roles, freelance work, and
            collaborations. I usually reply within a day.
          </p>
          <div className="mt-8 space-y-5">
            {details.map((d) => {
              const inner = (
                <>
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-teal-wash text-teal">
                    <d.icon size={17} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cloud-faint">
                      {d.label}
                    </div>
                    <div className="text-sm font-medium text-cloud">{d.value}</div>
                  </div>
                </>
              );
              return d.href ? (
                <a
                  key={d.label}
                  href={d.href}
                  className="flex items-center gap-3 transition-colors hover:text-teal"
                >
                  {inner}
                </a>
              ) : (
                <div key={d.label} className="flex items-center gap-3">
                  {inner}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card lg:col-span-3 p-8"
        >
          <ContactForm />
        </motion.div>
      </div>
    </SectionShell>
  );
}
