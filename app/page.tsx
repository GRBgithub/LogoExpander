/** @format */
"use client";
import "./global.css";
import React, { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

const Page = () => {
  return (
    <>
      <div className="w-screen h-screen bg-[rgb(240,240,240)] overflow-hidden">
        <div id="hero" className="w-screen h-screen">
          <main className="w-screen h-screen flex justify-center items-center">
            <LogoExpander
              id="1"
              logoSrc="/google.png"
              overlayPrimarySrc="https://arc-anglerfish-eu-central-1-prod-leparisien.s3.amazonaws.com/public/JUCWEBXJ4GSJDEOGXYNGPI2WDE.jpg"
              overlaySecondarySrc="https://f.hellowork.com/media/98355/1440_960/98355_63852403887277493048400284.jpeg"
              description="Collaborated with Google on AI-powered search optimization tools for enterprise clients."
              tagText="consulting"
            />
            <LogoExpander
              id="2"
              logoSrc="https://brandlogos.net/wp-content/uploads/2025/07/eni-logo_brandlogos.net_7sprq.png"
              overlayPrimarySrc="https://f.hellowork.com/media/98355/1440_960/98355_63852403887277493048400284.jpeg"
              overlaySecondarySrc="https://arc-anglerfish-eu-central-1-prod-leparisien.s3.amazonaws.com/public/JUCWEBXJ4GSJDEOGXYNGPI2WDE.jpg"
              description="Developed the design system for ENI's complete brand rebranding initiative."
              tagText="design"
            />
            <LogoExpander
              id="3"
              logoSrc="/wac.png"
              overlayPrimarySrc="https://www.lequipe.fr/_medias/img-photo-jpg/les-jo-auront-lieu-a-paris-en-2024-b-papon-l-equipe/1500000001138721/0:0,1998:1332-828-552-75/9682a.jpg"
              overlaySecondarySrc="https://arc-anglerfish-eu-central-1-prod-leparisien.s3.amazonaws.com/public/JUCWEBXJ4GSJDEOGXYNGPI2WDE.jpg"
              description="Created analytics dashboard for World Athletics during the Olympic Games."
              tagText="analytics"
            />
          </main>
        </div>
      </div>
    </>
  );
};

export default Page;

type LogoExpanderProps = {
  id: string;
  logoSrc?: string;
  overlayPrimarySrc?: string;
  overlaySecondarySrc?: string;
  description?: string;
  tagText?: string;
};

const LogoExpander: React.FC<LogoExpanderProps> = ({
  id,
  logoSrc = "/google.png",
  overlayPrimarySrc = "https://arc-anglerfish-eu-central-1-prod-leparisien.s3.amazonaws.com/public/JUCWEBXJ4GSJDEOGXYNGPI2WDE.jpg",
  overlaySecondarySrc = "/tableforge/hero.png",
  description = "Web application development for client projects.",
  tagText = "development",
}) => {
  const [active, setActive] = useState(false);
  return (
    <div className="flex justify-center items-center w-24">
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/80 h-full w-full z-10"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active && (
          <motion.div
            onMouseLeave={() => setActive(false)}
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: -2 }}
            exit={{ opacity: 0, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              mass: 0.8,
            }}
            layoutId={`google-${id}`}
            onClick={() => setActive(false)}
            className="w-80 bg-[rgb(240,240,240)]  rounded-lg  min-h-20 p-1 absolute z-[99999999]"
          >
            <motion.img
              initial={{ opacity: 0, top: 5, right: 5 }}
              animate={{ opacity: 0.9, top: -20, right: -20, rotate: 6 }}
              exit={{ opacity: 0, top: 5, right: 5 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 0.8,
                delay: 0.1,
              }}
              src={overlayPrimarySrc}
              alt="hero"
              className="w-20 aspect-video object-cover object-top absolute z-10 rounded-sm shadow-lg "
            />
            <motion.img
              initial={{ opacity: 0, top: 5, right: 5 }}
              animate={{ opacity: 0.7, top: -25, right: -20, rotate: -10 }}
              exit={{ opacity: 0, top: 5, right: 5 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 0.8,
                delay: 0.2,
              }}
              src={overlaySecondarySrc}
              alt="hero"
              className="w-20 aspect-video object-cover object-top absolute z-0 bg-black rounded-sm "
            />
            <motion.div
              className="w-full h-full bg-white rounded-lg
                  p-6 z-20 relative
                "
              style={{
                boxShadow:
                  "0 .5971439051427296px .5971439051427296px -.9375px #00000012,0 1.8108796073283884px 1.8108796073283884px -1.875px #00000012,0 4.786990141113346px 4.786990141113346px -2.8125px #0000000f,0 15px 15px -3.75px #00000008",
              }}
            >
              <div className="flex justify-between items-center">
                <motion.img
                  src={logoSrc}
                  alt="hero"
                  className="w-24 rounded-lg object-contain object-top "
                  layoutId={`google-logo-${id}`}
                />
                <motion.div
                  className={`text-[10px] text-black uppercase font-inter rounded-full px-2 py-1 border border-black/20 `}
                >
                  {tagText}
                </motion.div>
              </div>

              <motion.p
                className="mt-2 text-black"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {description}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!active && (
          <motion.div layoutId={`google-${id}`} onMouseEnter={() => setActive(true)} className="w-24  rounded-lg  p-2">
            <motion.div className="w-full h-full rounded-lg">
              <motion.img
                src={logoSrc}
                alt="hero"
                className="w-24  rounded-lg object-contain object-top grayscale"
                layoutId={`google-logo-${id}`}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
