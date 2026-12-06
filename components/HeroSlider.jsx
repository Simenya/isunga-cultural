"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { publicAsset } from "@/lib/site-assets";

const slides = ["/images/slide-1.jpg", "/images/slide-2.jpg", "/images/slide-3.jpg"].map(publicAsset);

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        {slides.map((src, index) => <Image key={src} className={index === active ? "hero-slide active" : "hero-slide"} src={src} alt="" fill sizes="100vw" priority={index === 0} />)}
      </div>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <Image className="hero-logo" src={publicAsset("/images/isunga-logo.png")} alt="Isunga Cultural Community Tours logo" width={118} height={118} priority />
        <h1 id="hero-title">Isunga Cultural Community<br />Tours</h1>
        <h2>Learning Through Discovery</h2>
        <p>Immerse yourself in the living traditions of Kibale. We connect you with the vibrant Toro and Bakiga cultures for an unforgettable safari experience, right at the heart of Kibale National Park.</p>
        <Link className="primary-btn" href="#experiences">Explore Our Experiences</Link>
        <div className="hero-dots" aria-label="Hero image selection">
          {slides.map((_, index) => <button key={index} className={index === active ? "active" : ""} onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`} aria-pressed={index === active} />)}
        </div>
      </div>
    </section>
  );
}
