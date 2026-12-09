"use client";

import React, { useState, useEffect, useRef } from "react";
import Header from "../src/components/Header";
import MainContent from "../src/components/MainContent";
import Footer from "../src/components/Footer";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const sections = sectionRefs.current.filter(Boolean);
      if (!sections.length) return;

      const scrollY = window.scrollY;

      // A short final section sitting at the end of the document can never
      // reach the middle of the viewport, so pin it once we're at the bottom.
      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveIndex(sections.length - 1);
        return;
      }

      const marker = scrollY + window.innerHeight / 2;
      let next = 0;

      sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= marker) next = index;
      });

      setActiveIndex(next);
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Order and length must stay in step with the sections in MainContent —
  // activeIndex maps section position to nav item position.
  const navItems = [
    { id: 1, name: "Intro", path: "intro" },
    { id: 2, name: "About Me", path: "aboutme" },
    { id: 3, name: "Skills", path: "tech" },
    { id: 4, name: "Projects", path: "projects" },
    { id: 5, name: "Contact Me", path: "contactme" },
  ];

  return (
    <div className="main-container">
      <Header activeIndex={activeIndex} navItems={navItems} />
      <MainContent sectionRefs={sectionRefs} />
      <Footer />
    </div>
  );
}
