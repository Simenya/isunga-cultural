"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const filters = [
  ["popular", "Popular"],
  ["cultural", "Cultural Immersion"],
  ["all", "All"],
  ["nature", "Nature & Wildlife"],
  ["adventure", "Adventure & Exploration"]
];

export default function ExperienceGrid({ experiences }) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const closeRef = useRef(null);

  const visible = experiences.filter((experience) => filter === "all" || experience.categories.includes(filter));
  const overview = selected?.sections[0];
  const detailSections = selected?.sections.slice(1) || [];

  useEffect(() => {
    if (!selected) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selected]);

  function openExperience(experience) {
    setExpanded(null);
    setSelected(experience);
  }

  return (
    <>
      <div className="filters" role="group" aria-label="Filter experiences">
        {filters.map(([value, label]) => <button key={value} className={filter === value ? "active" : ""} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>)}
      </div>
      <div className="experience-grid">
        {visible.map((experience) => (
          <button className="experience-card" type="button" key={experience.id} onClick={() => openExperience(experience)} aria-label={`Open details for ${experience.cardTitle}`}>
            <span className="experience-image"><Image src={experience.image} alt={`${experience.cardTitle} in western Uganda`} fill sizes="(max-width: 700px) 100vw, 33vw" /></span>
            <span className="experience-body">
              <strong>{experience.cardTitle}</strong>
              <span>{experience.summary}</span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="experience-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button ref={closeRef} className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close experience details">×</button>
            <h2 id="modal-title">{selected.title}</h2>
            <p className="modal-price">{selected.price}</p>
            <div className="modal-overview">
              <h3>Tour Overview</h3>
              {overview && <div className="modal-overview-copy" dangerouslySetInnerHTML={{ __html: overview.content }} />}
              <div className="modal-overview-meta">
                <p><strong>Location</strong><span>{selected.location}</span></p>
                <p><strong>Duration</strong><span>{selected.duration}</span></p>
              </div>
              <Link className="modal-reservation" href={`/book?experience=${selected.id}`} onClick={() => setSelected(null)}>Make Reservation</Link>
            </div>
            <div className="modal-sections">
              {detailSections.map((section, index) => {
                const isOpen = expanded === index;
                return (
                  <div className="modal-section" key={section.title}>
                    <button type="button" onClick={() => setExpanded(isOpen ? null : index)} aria-expanded={isOpen}>
                      {section.title}<span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <div className="modal-section-body" dangerouslySetInnerHTML={{ __html: section.content }} />}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
