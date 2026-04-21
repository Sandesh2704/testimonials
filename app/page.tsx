

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Testimonials() {
  const [active, setActive] = useState<number | null>(3);

  const data = [
    {
      company: "Netflix",
      title: "New Age Startup",
      review: "This platform completely transformed how our engineering team operates. Everything feels faster, cleaner, and much more intuitive than what we used before. I was impressed by how simple yet powerful the experience is. It saved us so much time and made our deployment workflow effortless.",
      author: "John Carter",
      role: "CTO Netflix",
      logo: "/netflix.png",
    },
    {
      company: "Cosmic",
      title: "Edtech Startup",
      review: "This platform completely transformed how our instructors manage their courses. Everything feels faster, cleaner, and much more intuitive than what we used before. I was impressed by how simple yet powerful the experience is. It saved us so much time and made our content workflow effortless.",
      author: "Sarah Lee",
      role: "Founder Cosmic",
      logo: "/cosmic.png",
    },
    {
      company: "Amazon",
      title: "Ecom Startup",
      review: "This platform completely transformed how our operations team handles logistics. Everything feels faster, cleaner, and much more intuitive than what we used before. I was impressed by how simple yet powerful the experience is. It saved us so much time and made our daily workflow effortless.",
      author: "Mike Ross",
      role: "Manager Amazon",
      logo: "/amazon.png",
    },
    {
      company: "Loom",
      title: "Fintech Startup",
      review: "This platform completely transformed how I manage my work. Everything feels faster, cleaner, and much more intuitive than what I used before. I was impressed by how simple yet powerful the experience is. It saved me so much time and made my daily workflow effortless.",
      author: "Peter Mac",
      role: "CEO Loom",
      logo: "/loom.png",
    },
    {
      company: "Google",
      title: "Fintech Startup",
      review: "This platform completely transformed how our development team builds products. Everything feels faster, cleaner, and much more intuitive than what we used before. I was impressed by how simple yet powerful the experience is. It saved us so much time and made our coding workflow effortless.",
      author: "Alex Kim",
      role: "Lead Google",
      logo: "/google.png",
    },
  ];

  return (
    <div className="max-w-[1200px] px-4 xl:px-0  mx-auto ">

      <div className="border-x  h-full md:h-screen border-[#333] flex flex-col" >
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="my-12 mx-auto max-w-[657px] px-3 flex flex-col items-center gap-3"
        >

          {/* TOP ROW */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-center w-fit py-1.5 gap-2 mx-auto"
          >
            <div className="w-5 h-5">
              <Image
                src="/boxes.png"
                alt="boxes"
                width={20}
                height={20}
                className="w-full h-full object-contain"
              />
            </div>

            <h1
              className="text-[14px] leading-3.5 tracking-[0.03em] uppercase text-[#2CC6FF] w-26 h-3.5"
              style={{ fontFamily: "Geist", fontWeight: 500 }}
            >
              testimonials
            </h1>
          </motion.div>

          {/* TITLE */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-1 items-center"
          >
            <h2
              className="text-[40px] leading-[50px] md:leading-[64px] tracking-[-0.05em] text-[#E6E6E6] max-w-[657px] text-center"
              style={{ fontFamily: "Gelasio", fontWeight: 400 }}
            >
              What Developers Are Saying
            </h2>
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5 }}
            className="text-[16px] leading-[26px] tracking-[-0.03em] text-[#A6A6A6] max-w-[551px] text-center mx-auto"
            style={{ fontFamily: "Geist", fontWeight: 400 }}
          >
            {`Real experiences from developers who've tried the tool in their everyday workflow from quick fixes to improving productivity.`}
          </motion.p>

        </motion.div>

        {/* DESKTOP */}
        <div className="hidden md:flex w-full">
          {data.map((item, i) => {
            const isActive = active === i;

            return (
              <motion.div
                key={i}
                initial={false}
                animate={{ width: isActive ? 400 : 200 }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 20,
                }}
                onHoverStart={() => setActive(i)}
                onHoverEnd={() => setActive(i)}
                className="relative h-[420px] border-y border-r border-[#333] overflow-hidden cursor-pointer"
              >

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="absolute top-0 left-0 w-full h-0.5 origin-left bg-gradient-to-r from-[#013874] via-[#2CC6FF] to-[#F47B79]"
                    />
                  )}
                </AnimatePresence>
                {/* LOGO */}
                <div className="absolute top-5 left-5 w-[73px] h-[22px]">
                  <Image
                    src={item.logo}
                    alt={item.company}
                    width={73}
                    height={22}
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* REVIEW */}
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 60,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute top-[76px] left-5 w-[347px] h-[174px]"
                >
                  <p
                    className="text-[16px] leading-[29px] tracking-[-0.03em] text-[#A6A6A6]"
                    style={{ fontFamily: "Geist" }}
                  >
                    {item.review}
                  </p>
                </motion.div>

                {/* BOTTOM */}
                <div className="absolute top-[338px] left-5 right-5 flex items-center">
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[24px] leading-[44px] text-[#E6E6E6] h-[44px] tracking-[-0.05em] truncate"
                      style={{ fontFamily: "Gelasio" }}
                    >
                      {item.company}
                    </p>

                    {!isActive && (
                      <p
                        className="text-[16px] leading-[26px] text-[#ADADAD] tracking-[-0.03em] h-[26px] truncate"
                        style={{ fontFamily: "Geist" }}
                      >
                        {item.title}
                      </p>
                    )}
                  </div>

                  {isActive && (
                    <div className="ml-4 flex flex-col shrink-0 items-end justify-center h-[50px]">
                      <p
                        className="text-[16px] leading-[24px] text-[#E6E6E6] tracking-[-0.05em]"
                        style={{ fontFamily: "Gelasio" }}
                      >
                        {item.author}
                      </p>

                      <p
                        className="text-[14px] leading-[26px] text-[#A6A6A6]/65 tracking-[-0.03em]"
                        style={{ fontFamily: "Geist" }}
                      >
                        {item.role}
                      </p>
                    </div>
                  )}
                </div>

                {/* GRADIENT */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                      className="absolute bottom-0 left-0 w-full h-[24px] origin-left bg-gradient-to-r from-[#013874] via-[#2CC6FF] to-[#F47B79] border-t border-[#333]"
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE / TABLET - FIXED VERSION */}
        <div className="md:hidden w-full flex flex-col  h-fit pb-16">
          <hr className="h-[1px] bg-[#333] border-none" />
          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative w-full min-h-[420px] flex flex-col justify-between overflow-hidden cursor-pointer p-6"
            >
              {/* LOGO */}

              <div>
                <div className="w-[73px] h-5.5 mb-6">
                  <Image
                    src={item.logo}
                    alt={item.company}
                    width={73}
                    height={22}
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* REVIEW - Now takes full width with proper padding */}
                <div className="w-full mb-6">
                  <p
                    className="text-[16px] leading-[29px] tracking-[-0.03em] text-[#A6A6A6]"
                    style={{ fontFamily: "Geist" }}
                  >
                    {item.review}
                  </p>
                </div>

              </div>


              {/* BOTTOM - Flex layout for mobile */}
              <div className="flex items-end justify-between gap-4 mt-auto">
                <div className="flex-1 min-w-0">
                  <p
                    className="text-[24px] leading-11 text-[#E6E6E6] tracking-[-0.05em] truncate"
                    style={{ fontFamily: "Gelasio" }}
                  >
                    {item.company}
                  </p>
                  <p
                    className="text-[16px] leading-6.5 text-[#ADADAD] tracking-[-0.03em] truncate"
                    style={{ fontFamily: "Geist" }}
                  >
                    {item.title}
                  </p>
                </div>

                <div className="flex flex-col shrink-0 items-end justify-center">
                  <p
                    className="text-[16px] leading-6 text-[#E6E6E6] tracking-[-0.05em] text-right"
                    style={{ fontFamily: "Gelasio" }}
                  >
                    {item.author}
                  </p>
                  <p
                    className="text-[14px] leading-6.5 text-[#A6A6A6]/65 tracking-[-0.03em] text-right"
                    style={{ fontFamily: "Geist" }}
                  >
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Subtle gradient line at bottom for mobile */}
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#013874] via-[#2CC6FF] to-[#F47B79]" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
