"use client";

import { useEffect, useState } from "react";

const WA = "https://wa.me/919445439261?text=";
const projects = [
  { title: "Living spaces", type: "RESIDENTIAL", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", note: "Warm material palettes · Layered lighting" },
  { title: "Material stories", type: "SURFACES & FINISHES", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85", note: "Feature walls · Louvers · Decorative panels" },
  { title: "Work & hospitality", type: "COMMERCIAL", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85", note: "Purposeful spaces · Considered details" },
  { title: "Kitchens & storage", type: "CUSTOM INTERIORS", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=85", note: "Modular kitchens · Wardrobes · Smart storage" },
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const [property, setProperty] = useState("Apartment");
  const [service, setService] = useState("Complete interiors");
  const [design, setDesign] = useState("2D + 3D design");
  const [area, setArea] = useState("1200");
  const [budget, setBudget] = useState("₹5–10 lakh");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1700);
    const interval = window.setInterval(() => setActive((v) => (v + 1) % projects.length), 5000);
    return () => { window.clearTimeout(timer); window.clearInterval(interval); };
  }, []);

  const sendEnquiry = () => {
    const message = [
      "Hello House Journal, I'd like to discuss a project.",
      `Name: ${name || "Not provided"}`, `Phone: ${phone || "Not provided"}`,
      `Property: ${property}`, `Requirement: ${service}`, `Design: ${design}`,
      `Approx. area: ${area} sq.ft.`, `Budget: ${budget}`,
    ].join("\n");
    window.open(WA + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <div className={`preloader ${loading ? "" : "preloaderDone"}`} aria-hidden={!loading}>
        <div className="loaderMark"><span/><span/><span/><span/></div>
        <div className="loaderWord">HOUSE JOURNAL</div>
        <div className="loaderLine">INTERIORS · MATERIALS · DESIGN</div>
        <div className="loaderProgress"><i/></div>
      </div>

      <header className="siteHeader">
        <a className="brand" href="#top"><span className="brandSymbol">H<span>J</span></span><span className="brandWords">HOUSE JOURNAL<small>INTERIORS THAT INSPIRE LIVING</small></span></a>
        <nav><a href="#approach">Approach</a><a href="#work">Portfolio</a><a href="#services">Services</a><a href="#estimator">Design enquiry</a></nav>
        <a className="headerCta" href="#contact">Start a project <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="heroGrid"/>
        <div className="heroCopy">
          <p className="eyebrow"><i/> CHENNAI · INTERIOR DESIGN & MATERIALS</p>
          <h1>Spaces made<br/>to feel <em>extraordinary.</em></h1>
          <p className="heroText">Considered interiors. Distinctive materials. Thoughtful execution. We bring every layer of your space together.</p>
          <div className="heroActions"><a className="button buttonGold" href="#work">Explore our work <span>↗</span></a><a className="textLink" href="#approach">Discover House Journal <span>↓</span></a></div>
          <div className="heroFoot"><span>01 / DESIGN WITH INTENTION</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="architecture" aria-hidden="true">
          <div className="orbit orbitOne"/><div className="orbit orbitTwo"/>
          <div className="archCube"><div className="cubeFace front"/><div className="cubeFace side"/><div className="cubeFace top"/></div>
          <div className="archFrame frameA"/><div className="archFrame frameB"/><div className="archDot dotA"/><div className="archDot dotB"/>
          <div className="archCaption">FORM / LIGHT / MATERIAL</div>
        </div>
        <div className="heroIndex">H J <span>—</span> 2026</div>
      </section>

      <div className="marquee"><div>DESIGN WITH PURPOSE <b>✳</b> MATERIALS WITH CHARACTER <b>✳</b> SPACES THAT INSPIRE <b>✳</b> DESIGN WITH PURPOSE <b>✳</b> MATERIALS WITH CHARACTER <b>✳</b> SPACES THAT INSPIRE <b>✳</b></div></div>

      <section className="introSection" id="approach">
        <div className="sectionKicker">01 / THE HOUSE JOURNAL APPROACH</div>
        <div className="introGrid"><h2>More than a look.<br/><em>A feeling.</em></h2><div><p className="lead">A well-designed space should feel considered from the first sketch to the final finish.</p><p>House Journal brings interior design, material selection and execution into one considered process — creating spaces that feel personal, work beautifully and age gracefully.</p><a className="underLink" href="#services">Discover what we do <span>↗</span></a></div></div>
        <div className="values"><div><b>01</b><span>Design-led thinking</span></div><div><b>02</b><span>Material intelligence</span></div><div><b>03</b><span>Detail-conscious execution</span></div></div>
      </section>

      <section className="portfolioSection" id="work">
        <div className="sectionTop"><div><div className="sectionKicker">02 / PORTFOLIO</div><h2>Spaces worth<br/><em>remembering.</em></h2></div><p>Explore the kinds of spaces and finishes we work with. Our verified project photography and case studies will be added as the portfolio is curated.</p></div>
        <div className="portfolioFeature">
          <div className="portfolioImage" style={{backgroundImage:`url(${projects[active].image})`}}/>
          <div className="portfolioOverlay"/>
          <div className="portfolioMeta"><span>{projects[active].type}</span><h3>{projects[active].title}</h3><p>{projects[active].note}</p><small>VISUAL DIRECTION / REFERENCE IMAGE</small></div>
          <div className="portfolioCount">0{active + 1} <i>/ 0{projects.length}</i></div>
        </div>
        <div className="portfolioThumbs">{projects.map((p, i) => <button key={p.title} className={active === i ? "thumb activeThumb" : "thumb"} onClick={() => setActive(i)}><span>0{i+1}</span>{p.title}<b>↗</b></button>)}</div>
      </section>

      <section className="servicesSection" id="services">
        <div className="sectionKicker">03 / WHAT WE DO</div><h2>Every detail,<br/><em>in harmony.</em></h2>
        <div className="serviceGrid">
          <article className="serviceCard"><div className="serviceNo">01</div><div className="lineIcon">⌂</div><h3>Residential interiors</h3><p>Homes shaped around your routines, preferences and the way you want to live.</p><a href="#estimator">Explore service ↗</a></article>
          <article className="serviceCard"><div className="serviceNo">02</div><div className="lineIcon">▱</div><h3>Commercial spaces</h3><p>Workplaces and customer-facing environments with clarity, character and purpose.</p><a href="#estimator">Explore service ↗</a></article>
          <article className="serviceCard"><div className="serviceNo">03</div><div className="lineIcon">◈</div><h3>2D & 3D design</h3><p>Space planning and visualisation to help you make confident decisions before execution.</p><a href="#estimator">Explore service ↗</a></article>
          <article className="serviceCard"><div className="serviceNo">04</div><div className="lineIcon">▦</div><h3>Materials & surfaces</h3><p>WPC louvers, fluted panels, UV marble sheets and decorative surface solutions.</p><a href="#materials">Explore materials ↗</a></article>
        </div>
      </section>

      <section className="materialsSection" id="materials"><div className="materialsVisual"><div className="materialTile tileOne"/><div className="materialTile tileTwo"/><div className="materialTile tileThree"/></div><div className="materialsCopy"><div className="sectionKicker">04 / MATERIAL LIBRARY</div><h2>Texture is<br/><em>the detail.</em></h2><p>From subtle grooves to statement surfaces, the right material gives a room its identity.</p><div className="materialList"><span>WPC & wood-finish louvers</span><span>Fluted & charcoal panels</span><span>UV marble & decorative sheets</span><span>Ceiling and wall finishes</span></div><a className="button buttonOutline" href="#contact">Request the material catalogue ↗</a></div></section>

      <section className="estimatorSection" id="estimator">
        <div className="sectionKicker">05 / YOUR PROJECT STARTS HERE</div><div className="estimatorGrid"><div><h2>Let's shape your<br/><em>first brief.</em></h2><p className="lead">A few details help us understand the space, the design support you need and the next best step.</p><p className="finePrint">This is a project brief builder, not an automated price promise. Final estimates are prepared after scope discussion, measurements and material selection.</p></div>
          <div className="estimatorForm">
            <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/></label>
            <label>Phone number<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91" inputMode="tel"/></label>
            <label>Property type<select value={property} onChange={e=>setProperty(e.target.value)}><option>Apartment</option><option>Independent house</option><option>Villa</option><option>Office</option><option>Retail / commercial</option></select></label>
            <label>What do you need?<select value={service} onChange={e=>setService(e.target.value)}><option>Complete interiors</option><option>Selected room interiors</option><option>Modular kitchen / wardrobes</option><option>Decorative panels & materials</option><option>Commercial interiors</option></select></label>
            <label>Design support<select value={design} onChange={e=>setDesign(e.target.value)}><option>2D + 3D design</option><option>2D layout</option><option>3D visualisation</option><option>Design + execution</option><option>Material supply only</option></select></label>
            <label>Approximate area (sq.ft.)<input value={area} onChange={e=>setArea(e.target.value.replace(/[^0-9]/g,""))} inputMode="numeric" placeholder="e.g. 1200"/></label>
            <label className="fullField">Expected budget<select value={budget} onChange={e=>setBudget(e.target.value)}><option>Not decided yet</option><option>Below ₹5 lakh</option><option>₹5–10 lakh</option><option>₹10–20 lakh</option><option>₹20–35 lakh</option><option>₹35 lakh+</option></select></label>
            <button className="button buttonGold submitButton" onClick={sendEnquiry}>Send project brief on WhatsApp <span>↗</span></button>
          </div>
        </div>
      </section>

      <section className="processSection"><div className="sectionKicker">06 / A CLEARER PROCESS</div><h2>From first thought<br/><em>to final detail.</em></h2><div className="processGrid"><div><b>01</b><h3>Understand</h3><p>We learn about your space, needs, preferences and budget.</p></div><div><b>02</b><h3>Design</h3><p>We develop layouts, visual direction and material choices.</p></div><div><b>03</b><h3>Refine</h3><p>We align the scope, measurements, finishes and estimate.</p></div><div><b>04</b><h3>Execute</h3><p>We coordinate the agreed work through to completion.</p></div></div></section>

      <section className="contactSection" id="contact"><div className="contactOrb"/><div className="sectionKicker">07 / START A CONVERSATION</div><h2>Your space.<br/><em>Our next story.</em></h2><p>Tell us what you're imagining. We'll take it from there.</p><div className="contactActions"><a className="button buttonGold" href={WA + encodeURIComponent("Hello House Journal, I'd like to discuss an interior project.")}>WhatsApp House Journal ↗</a><a className="button buttonOutline" href="https://www.instagram.com/_house_journal_/" target="_blank" rel="noreferrer">Follow on Instagram ↗</a></div><div className="contactDetails"><span>CHENNAI · TAMIL NADU</span><span>INTERIORS THAT INSPIRE LIVING</span></div></section>
      <footer className="footer"><a className="brand" href="#top"><span className="brandSymbol">H<span>J</span></span><span className="brandWords">HOUSE JOURNAL<small>INTERIORS THAT INSPIRE LIVING</small></span></a><p>Thoughtful interiors. Distinctive materials. Spaces that feel like yours.</p><div><a href="#work">Portfolio</a><a href="#services">Services</a><a href="#estimator">Project brief</a><a href="https://www.instagram.com/_house_journal_/" target="_blank" rel="noreferrer">Instagram ↗</a></div><small>© 2026 HOUSE JOURNAL. ALL RIGHTS RESERVED.</small></footer>
      <a className="floatingWhatsApp" href={WA + encodeURIComponent("Hi House Journal, I'd like to discuss a project.")} aria-label="WhatsApp">↗</a>
    </main>
  );
}