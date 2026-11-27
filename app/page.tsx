"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Menu, X } from "lucide-react";

const projects = [
  { name: "Sarnam Sky View", place: "Gandhinagar, Gujarat", type: "Residence", imageId: "1", image: "/images/projects/1/1.jpg", images: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"], number: "01" },
  { name: "The Mihir Residence", place: "Gandhinagar, Gujarat", type: "Residence", imageId: "2", image: "/images/projects/2/1.jpg", images: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.png", "9.png", "10.jpg"], number: "02" },
  { name: "Rajikhushi House", place: "Ahmedabad, Gujarat", type: "Residence", imageId: "3", image: "/images/projects/3/1.jpg", images: ["1.JPG", "2.JPG", "3.JPG", "4.JPG", "5.JPG", "6.JPG", "7.JPG", "8.JPG", "9.JPG", "11.JPG", "12.JPG", "13.JPG", "14.JPG", "15.JPG", "16.JPG"], number: "03" },
  { name: "Sky Villa", place: "Ahmedabad, Gujarat", type: "Residence", imageId: "5", image: "/images/projects/5/1.jpg", images: ["1.JPG", "2.JPG", "3.JPG", "4.JPG", "5.JPG", "6.JPG", "7.JPG", "8.JPG"], number: "04" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const sendInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Interior design enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:info.vansterior@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const closeGallery = () => setActiveProject(null);
  const moveGallery = (step: number) => {
    if (activeProject === null) return;
    const count = projects[activeProject].images.length;
    setActiveImage((current) => (current + step + count) % count);
  };

  useEffect(() => {
    if (activeProject === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") moveGallery(1);
      if (event.key === "ArrowLeft") moveGallery(-1);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("gallery-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("gallery-open");
    };
  }, [activeProject]);

  return <main>
    <header className="header">
      <a className="brand" href="#top" aria-label="Vansterior home"><span className="brand-mark">V<span>.</span></span><span className="brand-name">VANSTERIOR<small>INTERIOR STUDIO · AHMEDABAD</small></span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#work" onClick={() => setMenuOpen(false)}>Our work</a><a href="#studio" onClick={() => setMenuOpen(false)}>Studio</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line"/> SPACES WITH A SOUL · AHMEDABAD & BEYOND</p><h1>A little more<br/>like <em>you.</em></h1><p className="hero-text">We shape thoughtful interiors around the people who live in them. Warm, considered spaces that feel like they were always yours.</p><a className="button button-dark" href="#work">Explore our work <ArrowDown size={15}/></a><div className="hero-note"><span>01 — 04</span><span>Homes, considered<br/>from the inside out.</span></div></div>
      <div className="hero-visual"><div className="hero-image"/><div className="image-label"><span>01 / A HOME THAT FEELS LIKE HOME</span><span>AHMEDABAD, INDIA</span></div><div className="hero-stamp">V<span>·</span></div></div>
      <div className="hero-side">INTERIOR DESIGN · TURNKEY EXECUTION · STYLING</div>
    </section>

    <section className="intro" id="studio"><div className="section-index">01 <span>—</span> THE STUDIO</div><div className="intro-copy"><p className="eyebrow">A MORE PERSONAL KIND OF DESIGN</p><h2>Good design is<br/>felt before it’s <em>seen.</em></h2><p className="body-copy">A home should hold your stories, not just your furniture. We’re a close-knit interior studio creating deeply personal spaces with a light touch, a clear point of view, and care in every detail.</p><a className="text-link" href="#contact">A little about us <ArrowRight size={16}/></a></div><div className="intro-aside"><span className="aside-number">08<span>+</span></span><p>years shaping<br/>spaces & stories</p><span className="aside-rule"/><p>Ahmedabad<br/>Gujarat, India</p></div></section>

    <section className="work" id="work"><div className="work-heading"><div><div className="section-index">02 <span>—</span> SELECTED PROJECTS</div><h2>Rooms to<br/><em>remember.</em></h2></div><p className="body-copy">A collection of homes shaped around their people, their rituals, and the small everyday moments that make a space feel like yours.</p></div><div className="project-grid">{projects.map((p, i) => <button type="button" onClick={() => { setActiveProject(i); setActiveImage(0); }} className={`project-card project-${i + 1}`} key={p.number} aria-label={`Open ${p.name} photo gallery`}><div className="project-photo" style={{ backgroundImage: `url('${p.image}')` }}><span className="project-open"><ArrowUpRight size={18}/></span><span className="project-count">{p.number}</span></div><div className="project-meta"><div><h3>{p.name}</h3><p>{p.place}</p></div><span>{p.type}</span></div></button>)}</div><div className="work-footer"><span>EVERY SPACE HAS A STORY. HERE ARE A FEW OF OURS.</span><a className="text-link" href="#contact">Start your own <ArrowRight size={16}/></a></div></section>

    <section className="quote-band"><span className="quote-mark">“</span><p>We don’t just make a room beautiful.<br/>We make it <em>belong to you.</em></p><span className="quote-credit">THE VANSTERIOR APPROACH</span></section>

    <section className="services" id="services"><div className="section-index">03 <span>—</span> WHAT WE DO</div><div className="services-content"><h2>From first sketch<br/>to <em>final touch.</em></h2><p className="body-copy">One thoughtful process, from the first conversation to the moment you walk in.</p><div className="service-list"><div><span>01</span><h3>Interior design</h3><p>Space planning, material palettes, and a considered design that feels unmistakably yours.</p><ArrowUpRight size={17}/></div><div><span>02</span><h3>Turnkey execution</h3><p>We bring the idea to life, coordinating every craft, finish, and final detail.</p><ArrowUpRight size={17}/></div><div><span>03</span><h3>Styling & finishing</h3><p>The last layer: objects, textures, and all the little things that make a space yours.</p><ArrowUpRight size={17}/></div></div></div></section>

    <section className="contact" id="contact"><div className="contact-left"><div className="section-index">04 <span>—</span> YOUR NEXT CHAPTER</div><h2>Let’s make<br/>room for <em>you.</em></h2><p>Have a space in mind? Tell us a little about it. We’d love to hear what you’re dreaming up.</p><a href="mailto:info.vansterior@gmail.com" className="contact-email">info.vansterior@gmail.com <ArrowUpRight size={17}/></a><a href="tel:+919930750206" className="contact-email">+91 99307 50206 <ArrowUpRight size={17}/></a><div className="contact-location">PARKVIEW NEXUS · AHMEDABAD, GUJARAT<br/>WORKING ACROSS INDIA</div></div><form className="contact-form" onSubmit={sendInquiry}><label>Your name<input required name="name" placeholder="What should we call you?"/></label><label>Email address<input required type="email" name="email" placeholder="you@example.com"/></label><label>Tell us about your space<textarea required name="message" rows={3} placeholder="A home, a feeling, a starting point…"/></label><button className="button button-light" type="submit">{sent ? "Your email app should open" : "Send your note"} <ArrowRight size={15}/></button><small>This opens an email draft addressed to our studio.</small></form></section>

    <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">V<span>.</span></span><span className="brand-name">VANSTERIOR<small>INTERIOR STUDIO</small></span></a><span className="footer-note">MADE WITH CARE IN AHMEDABAD, INDIA</span><a href="https://instagram.com" className="social" aria-label="Instagram"><Instagram size={18}/></a><span className="copyright">© VANSTERIOR 2026</span></footer>

    {activeProject !== null && <div className="gallery-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeGallery(); }}><section className="gallery-dialog" role="dialog" aria-modal="true" aria-label={`${projects[activeProject].name} photo gallery`}><header className="gallery-header"><div><span className="gallery-kicker">PROJECT {projects[activeProject].number} · {projects[activeProject].place.toUpperCase()}</span><h2>{projects[activeProject].name}</h2></div><button className="gallery-close" onClick={closeGallery} aria-label="Close gallery"><X size={21}/></button></header><div className="gallery-stage"><div className="gallery-photo" role="img" aria-label={`${projects[activeProject].name}, photo ${activeImage + 1}`} style={{ backgroundImage: `url('/images/projects/${projects[activeProject].imageId}/${projects[activeProject].images[activeImage]}')` }}/><button className="gallery-arrow gallery-prev" onClick={() => moveGallery(-1)} aria-label="Previous photo"><ArrowLeft size={19}/></button><button className="gallery-arrow gallery-next" onClick={() => moveGallery(1)} aria-label="Next photo"><ArrowRight size={19}/></button><span className="gallery-position">{String(activeImage + 1).padStart(2, "0")} <span>/</span> {String(projects[activeProject].images.length).padStart(2, "0")}</span></div><div className="gallery-thumbnails" aria-label="Choose a photo">{projects[activeProject].images.map((image, index) => <button key={image} className={index === activeImage ? "gallery-thumb selected" : "gallery-thumb"} onClick={() => setActiveImage(index)} aria-label={`Show photo ${index + 1}`} aria-current={index === activeImage ? "true" : undefined} style={{ backgroundImage: `url('/images/projects/${projects[activeProject].imageId}/${image}')` }}/>)}</div></section></div>}
  </main>;
}
