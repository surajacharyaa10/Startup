"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiMail, FiPhone, FiMessageSquare } from "react-icons/fi";
import Link from "next/link";
import { contactApi } from "@/lib/api/contact";
import { ContactInfo } from "@/lib/types/contact";

export default function CTA() {
  const [contact, setContact] = useState<ContactInfo | null>(null);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await contactApi.getContact();
        if (response.success && response.data) {
          setContact(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch contact details", error);
      }
    };
    fetchContactData();
  }, []);

  return (
    <section className="py-20 bg-[#181824]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[20px] bg-[#26253b] px-8 py-14 md:p-16 text-center"
        >
          <h2 className="font-display text-[40px] md:text-[64px] font-semibold text-white mb-5 leading-[0.98] tracking-[-0.02em] max-w-[760px] mx-auto">
            Ready to Build Something{" "}
            <span className="text-[#ff4a36]">Amazing?</span>
          </h2>

          <p className="text-[#8e8da0] text-[16px] md:text-[18px] mb-9 max-w-[560px] mx-auto leading-[1.4] tracking-[-0.01em]">
            Let&apos;s turn your vision into reality. Get in touch with our team and
            start your digital transformation journey today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-[#ff4a36] px-8 py-3.5 text-[16px] font-medium tracking-[-0.01em] text-white transition-all hover:opacity-90 hover:-translate-y-0.5"
            >
              <span>Start Your Project</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            {contact?.whatsapp ? (
              <a
                href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-[#181824] hover:bg-[#1e1e2e] px-8 py-3.5 text-[16px] font-medium tracking-[-0.01em] text-white transition-colors"
              >
                <FiMessageSquare className="w-4 h-4 text-[#8e8da0]" />
                <span>Schedule a Call</span>
              </a>
            ) : (
              <Link
                href="/book-meeting"
                className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-[#181824] hover:bg-[#1e1e2e] px-8 py-3.5 text-[16px] font-medium tracking-[-0.01em] text-white transition-colors"
              >
                <span>Schedule a Call</span>
              </Link>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-[14px] text-[#8e8da0]">
            <div className="flex items-center gap-2">
              <FiMail className="w-4 h-4 text-[#ff4a36]" />
              <span>{contact?.email || "Loading..."}</span>
            </div>

            <div className="hidden sm:block w-px h-4 bg-[#181824]" />

            <div className="flex items-center gap-2">
              <FiPhone className="w-4 h-4 text-[#ff4a36]" />
              <span>{contact?.phone || "Loading..."}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
