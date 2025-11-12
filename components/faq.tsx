"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconPlus } from "@tabler/icons-react";

const faqs = [
  {
    question: "What is CollectX?",
    answer:
      "CollectX is a Web Scraping & Data Extraction platform. It provides automated crawlers, anti-bot handling, AI parsing, data transformation, and export capabilities to help you reliably collect data from any website.",
  },
  {
    question: "Can you handle common anti-bot measures?",
    answer:
      "We support smart proxy rotation, dynamic user agents, rate limiting and retries, headless browsing with anti-detection strategies, which significantly improve success rates. Always comply with target sites’ terms of use and applicable laws.",
  },
  {
    question: "How can I export data to my systems?",
    answer:
      "We support JSON/CSV export, Webhook streaming, REST API retrieval, and exporting to common data warehouses such as S3 and BigQuery.",
  },
  {
    question: "Do you provide AI-assisted content parsing?",
    answer:
      "Yes. With AI-assisted selectors and schema mapping, we parse complex DOM structures, SPA pages, and dynamic content, and output clean, structured data.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-semibold mb-4">
            Frequently Asked Questions about <span className="text-[#FF6B2B]">Web Scraping</span>
          </h2>
          <p className="text-neutral-600 max-w-3xl mx-auto">
            We&apos;ve compiled the most common questions about web data collection, covering capabilities, compliance, export methods, and AI parsing.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 rounded-[22px] bg-[#DCDCDC] p-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-[17px] border border-[#EBEBEB] bg-gradient-to-b from-[#F6F6F6] via-[#FDFDFD] to-[#F6F6F6] shadow-[0px_95px_27px_0px_rgba(0,0,0,0.00),_0px_61px_24px_0px_rgba(0,0,0,0.03),_0px_34px_21px_0px_rgba(0,0,0,0.11),_0px_15px_15px_0px_rgba(0,0,0,0.19),_0px_4px_8px_0px_rgba(0,0,0,0.22)] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center gap-2 text-left"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <IconPlus size={20} className="text-[#FF6B2B]" />
                </motion.div>
                <span className="text-lg text-neutral-800">{faq.question}</span>
              </button>
              <AnimatePresence mode="sync">
                {openIndex === index && (
                  <motion.div
                    key={`content-${index}`}
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { 
                        height: "auto",
                        opacity: 1,
                        transition: { 
                          type: "spring",
                          stiffness: 400,
                          damping: 40,
                          mass: 1
                        }
                      },
                      collapsed: { 
                        height: 0,
                        opacity: 0,
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 40,
                          mass: 1
                        }
                      }
                    }}
                    className="px-6 overflow-hidden"
                  >
                    <div className="pb-5">
                      <p className="text-neutral-600">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}