"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/#experiences", label: "Experiences" },
  { href: "/about#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/book", label: "Book" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [focusedSection, setFocusedSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let frame;
    const updateNavigation = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);

        if (pathname === "/") {
          const sections = ["home", "experiences", "community", "testimonials"];
          const current = sections.reduce((active, id) => {
            const section = document.getElementById(id);
            return section && section.getBoundingClientRect().top <= 150 ? id : active;
          }, "home");
          setFocusedSection(current);
        } else if (pathname === "/about") {
          const projects = document.getElementById("projects");
          setFocusedSection(projects && projects.getBoundingClientRect().top <= 150 ? "projects" : "about");
        } else {
          setFocusedSection("");
        }
      });
    };

    frame = window.requestAnimationFrame(updateNavigation);
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("hashchange", updateNavigation);
    return () => {
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("hashchange", updateNavigation);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function isActive(link) {
    if (link.href === "/book") return pathname === "/book";
    if (link.href === "/blog") return pathname === "/blog";
    if (link.href === "/about") return pathname === "/about" && focusedSection !== "projects";
    if (link.href === "/about#projects") return pathname === "/about" && focusedSection === "projects";
    if (link.href === "/#experiences") return pathname === "/" && focusedSection === "experiences";
    if (link.href === "/#testimonials") return pathname === "/" && focusedSection === "testimonials";
    return false;
  }

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="container nav-wrap">
        <Link className="brand-home" href="/" aria-label="Isunga Cultural Community Tours home">Isunga</Link>
        <button className="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span /><span /><span />
        </button>
        <nav className={open ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          {links.map((link) => <Link className={isActive(link) ? "active" : ""} href={link.href} key={link.label} onClick={() => setOpen(false)} aria-current={isActive(link) ? "page" : undefined}>{link.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
