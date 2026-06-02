"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Priya Kumar",
    role: "Social Media Manager",
    review:
      "The AI caption generator saved me hours every week. My Instagram engagement doubled in just one month.",
    avatar: "PK",
  },
  {
    name: "Ananya Mehta",
    role: "Agency Owner, Chennai",
    review:
      "As a digital agency owner managing 20+ clients, this platform changed everything for us. The CRM, AI captions, and poster generator in one place helped us scale fast.",
    avatar: "AM",
  },
  {
    name: "Rahul Sharma",
    role: "SEO Consultant",
    review:
      "We improved our client&apos;s ranking from page 3 to page 1 in just 6 weeks using the SEO analyzer. Worth every rupee.",
    avatar: "RS",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-4 py-14 sm:px-6 lg:px-10 lg:py-18">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/60 px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <span className="text-sm text-pink-500">Star</span>
            <span className="text-sm font-medium text-gray-700">Customer Reviews</span>
          </div>
          <h2 className="text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight text-gray-900">
            Loved By Marketers
            <span className="mt-1 block bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#60A5FA] bg-clip-text text-transparent">
              Across India
            </span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600">
            See what our customers say about Ragathisri Digihub.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-5 sm:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ marginTop: index === 1 ? "1.5rem" : "0" }}
              className={`rounded-[20px] border border-white/55 bg-white/65 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(236,72,153,0.08)] ${
                index === 1 ? "bg-gradient-to-br from-pink-50/60 to-blue-50/60" : ""
              }`}
            >
              <div className="mb-3 text-sm tracking-wider text-yellow-400">Five Stars</div>

              <p className="mb-4 text-sm leading-7 text-gray-600">
                <span className="mr-1 text-2xl leading-none text-pink-400">&quot;</span>
                {item.review}
              </p>

              <div className="flex items-center gap-3 border-t border-white/50 pt-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] to-[#60A5FA] text-xs font-bold text-white shadow-md">
                  {item.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
