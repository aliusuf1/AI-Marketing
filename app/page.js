"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, AtSign, BriefcaseBusiness, Check, Globe2,
  Mail, MapPin, Menu, MessageCircle, Phone, Quote, Star, X
} from "lucide-react";

const solutions = [
  { icon: "/figma/aa7591e4eefd139c.png", title: "Real Estate Solutions", subtitle: "Buyer Acquisition & Project Marketing", points: ["Buyer Acquisition System™", "Project Launch Marketing", "Billboard & Offline Campaign Integration", "Lead Conversion & CRM Setup", "Real Estate Performance Analytics"] },
  { icon: "/figma/c172240fe8093bb9.png", title: "Medical & Aesthetic Clinic Solutions", subtitle: "Patient Acquisition & Booking Systems", points: ["Patient Acquisition System™", "Appointment Booking Automation", "Local Clinic Visibility Campaigns", "Treatment Funnel Optimization", "Patient Analytics & Tracking"] },
  { icon: "/figma/13677eb468690507.png", title: "Education & Institute Solutions", subtitle: "Student Enrollment Systems", points: ["Student Enrollment System™", "Admission Funnel Setup", "Campaigns for Intake Seasons", "Inquiry Follow-Up Automation", "Enrollment Tracking Dashboard"] },
  { icon: "/figma/e7ae03492d000e56.png", title: "Automotive Solutions", subtitle: "Showroom Traffic & Lead Systems", points: ["Showroom Lead System™", "Test Drive Booking System", "Local Visibility Campaigns", "Lead Tracking & Call Attribution", "Conversion Optimization"] },
];

const reasons = [
  ["Industry-Focused Expertise", "We understand the unique challenges of different industries and create strategies that deliver relevant results."],
  ["Customized Solutions", "Every solution is different. We design and develop strategies that align with your organization instead of using a one-size-fits-all approach."],
  ["Quality & Innovation", "Our team combines modern technologies and creative thinking to deliver high-quality, forward-looking digital solutions."],
  ["Dedicated Support", "From planning to deployment and beyond, we provide reliable support to ensure your business continues to grow successfully."],
];

const testimonials = [
  { title: "Transforming Our Online Presence!", text: "Working with AI Marketing LABZ has been a game-changer for our brand. Their creative approach and attention to detail transformed our online presence, leading to a significant increase in engagement and sales.", name: "Jake Nackos", role: "Marketing Director, EcoBrands", image: "/figma/c51d503d8b185bb0.jpg" },
  { title: "Innovative Solutions That Deliver!", text: "The team exceeded our expectations in every way. They understood our vision and delivered innovative solutions that helped us stand out in a competitive market.", name: "Michael Lee", role: "Founder, TechSavvy Solutions", image: "/figma/6c9b8b96caa70697.jpg" },
  { title: "A Team That Truly Understands Growth!", text: "Their strategic direction gave us clarity, better-quality leads, and a campaign system we can confidently scale. Communication was excellent throughout.", name: "Sarah Johnson", role: "Brand Manager, EcoBrands", image: "/figma/c51d503d8b185bb0.jpg" },
  { title: "Measurable Results, Exceptional Support!", text: "From the first workshop to launch, every detail was handled with care. We now have a much stronger digital presence and a reliable flow of new opportunities.", name: "Michael Lee", role: "Founder, TechSavvy Solutions", image: "/figma/6c9b8b96caa70697.jpg" },
];

function Logo({ large = false }) {
  return <a href="#home" className={large ? "logo logo-large" : "logo"}><img src="/figma/4d7c0b78e0b8d8dd.png" alt="AI Marketing LABZ" /></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeReason, setActiveReason] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const visibleTestimonials = useMemo(() => [
    testimonials[testimonialIndex],
    testimonials[(testimonialIndex + 1) % testimonials.length],
  ], [testimonialIndex]);

  const previousTestimonial = () => setTestimonialIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  const nextTestimonial = () => setTestimonialIndex((current) => (current + 1) % testimonials.length);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(nextTestimonial, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <header className="figma-header">
        <div className="figma-container header-inner">
          <Logo />
          <nav className={menuOpen ? "figma-nav open" : "figma-nav"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
            <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact us</a>
          </nav>
          <div className="header-actions"><a className="arabic" href="#"><img src="/figma/8a2cdcb30101cd3b.png" alt="UAE" /> العربية</a><button onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation">{menuOpen ? <X /> : <Menu />}</button></div>
        </div>
      </header>

      <section className="figma-hero" id="home">
        <div className="hero-center hero-animate">
          <span>Your All-In-One Marketing Solutions Expert</span>
          <h1>AI MARKETING LABZ</h1>
          <a href="#contact" className="figma-outline-button">Let&apos;s Discuss <i /></a>
        </div>
      </section>

      <section className="client-strip" aria-label="Partner brands"><div className="client-track">{["c∞", "◎ LOGOIPSUM", "M", "logoipsum", "◉ IPSUM", "L◎GO", "c∞", "◎ LOGOIPSUM", "M", "logoipsum"].map((x,i)=><span key={i}>{x}</span>)}</div></section>

      <section className="figma-section who" id="about">
        <div className="figma-container two-col">
          <div className="who-image reveal reveal-left"><img src="/figma/cce14dac5e47e1c5.png" alt="AI powered digital marketing"/><i className="orb orb-one"/><i className="orb orb-two"/></div>
          <div className="who-copy reveal reveal-right"><p className="kicker">Who <b>We Are</b></p><h2>Who <b>We Are</b></h2><p>AI Digital Marketing LABZ is a next-generation digital marketing agency based in the UAE. We combine artificial intelligence, creative strategy, and performance marketing to help brands grow smarter, faster, and stronger in the digital world.</p><p>From startups to established businesses, we create scalable marketing systems that deliver measurable results.</p><a className="small-outline" href="#services">Learn More</a></div>
        </div>
      </section>

      <section className="smart-brands" id="portfolio">
        <div className="reveal reveal-up"><h2>AI-POWERED <b>DIGITAL MARKETING</b><br/>FOR SMART BRANDS</h2><p>We help UAE businesses grow faster with data-driven strategies,<br/>automation, and high-performance campaigns.</p><div><a href="#contact" className="small-outline">Let&apos;s Discuss</a><a href="#contact" className="small-outline">Get A Quote</a></div></div>
      </section>

      <section className="figma-section solutions" id="services">
        <div className="figma-container">
          <div className="figma-heading reveal reveal-up"><h2>Our <b>Solutions</b></h2><p>Tailored digital solutions designed for businesses across<br/>multiple industries.</p></div>
          <div className="solution-cards">
            {solutions.map((solution,index)=><article className="reveal reveal-up" style={{transitionDelay:`${index * 90}ms`}} key={solution.title}><img src={solution.icon} alt=""/><h3>{solution.title}</h3><p className="solution-subtitle">{solution.subtitle}</p><ul>{solution.points.map((point,itemIndex)=><li key={point}><Check/> <span>{itemIndex + 1}. {point}</span></li>)}</ul><a href="#contact">Explore Solution</a></article>)}
          </div>
        </div>
      </section>

      <section className="figma-stats"><div className="figma-container">{[["250+","Skilled Professionals"],["500+","Projects Delivered"],["15+","Years in Business"],["350+","Happy Clients"]].map(([number,label],index)=><div className="reveal reveal-up" style={{transitionDelay:`${index * 80}ms`}} key={label}><strong>{number}</strong><span>{label}</span></div>)}</div></section>

      <section className="figma-section choose" id="why-us">
        <div className="figma-container">
          <div className="figma-heading reveal reveal-up"><h2>Why <b>Choose Us</b></h2><p>We combine strategy, creativity, and technology to deliver tailored digital solutions that help<br/>businesses grow, improve efficiency, and achieve measurable results.</p></div>
          <div className="choose-grid"><div className="reason-list reveal reveal-left">{reasons.map(([title,text],index)=><article role="button" tabIndex="0" onClick={()=>setActiveReason(index)} onKeyDown={(event)=>{if(event.key==="Enter"||event.key===" ")setActiveReason(index)}} className={index===activeReason?"active":""} key={title}><span><Check/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="choose-image reveal reveal-right"><img src="/figma/946d1be1a61d87be.png" alt="Team collaborating around a table"/></div></div>
        </div>
      </section>

      <section className="figma-section reviews" id="testimonials">
        <div className="figma-container">
          <div className="figma-heading reveal reveal-up"><span>What Our Clients Say</span><h2>Hear From <b>Our Clients</b></h2><p>Clients share their experiences, highlighting the impact of our tailored<br/>strategies and dedicated support.</p></div>
          <div className="review-row reveal reveal-up" aria-live="polite"><button onClick={previousTestimonial} aria-label="Previous testimonial"><ArrowLeft/></button>{visibleTestimonials.map((review,index)=><article className={`review-card ${index===1?"second-card":""}`} key={`${review.name}-${testimonialIndex}-${index}`}><div className="stars">{[1,2,3,4,5].map(i=><Star key={i} fill="currentColor"/>)}</div><h3>{review.title}</h3><p>{review.text}</p><div className="review-person"><img src={review.image} alt={review.name}/><div><strong>{review.name}</strong><span>{review.role}</span></div><Quote/></div></article>)}<button onClick={nextTestimonial} aria-label="Next testimonial"><ArrowRight/></button></div>
        </div>
      </section>

      <section className="figma-contact" id="contact">
        <div className="figma-container contact-layout">
          <div className="contact-info reveal reveal-left"><h2>READY TO HELP<br/>YOU, CALL NOW!</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.</p><a href="tel:+97143423509"><span><Phone/></span><div><small>PHONE</small>+971 4 34 23 509</div></a><a href="mailto:info@aimarketinglabz.ae"><span><Mail/></span><div><small>EMAIL</small>info@aimarketinglabz.ae</div></a><div className="address"><span><MapPin/></span><div><small>ADDRESS</small>Office No. 206, Al Sundos Tower, Al Nahda, Dubai, UAE</div></div></div>
          <form className="reveal reveal-right" onSubmit={(e)=>{e.preventDefault();setSent(true)}}><h3>Send a Message</h3><input required placeholder="Name"/><input required type="email" placeholder="Email Address"/><textarea required rows="4" placeholder="Message"/><button type="submit">{sent?"Message Sent ✓":"Get A Touch"}</button></form>
        </div>
      </section>

      <footer className="figma-footer"><div className="figma-container footer-main"><div><Logo large/><p>Learn more about our mission, values, and the team dedicated to driving your digital success.</p><h4>FOLLOW US</h4><div className="social"><a href="#"><AtSign/></a><a href="#"><BriefcaseBusiness/></a><a href="#"><Globe2/></a></div></div><div><h3>Quick Link</h3><a href="#home">Home</a><a href="#about">About us</a><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#contact">Contact</a></div><div><h3>Contact Detail</h3><a href="tel:+97143423509">+971 4 34 23 509</a><a href="mailto:info@aimarketinglabz.ae">info@aimarketinglabz.ae</a><p>Office No. 206, Al Sundos Tower, Al Nahda, Dubai, United Arab Emirates</p></div><div><h3>Legal</h3><a href="#">Privacy Policy</a><a href="#">Terms of Service</a></div></div><div className="footer-cta figma-container"><a href="#contact">GET IN TOUCH</a><a href="tel:+97143423509">CALL NOW</a><a href="https://wa.me/97143423509">WHATSAPP</a></div><div className="footer-bottom">2025 © Aimarketinglabz. All Rights Reserved.</div></footer>
      <a className="figma-whatsapp" href="https://wa.me/97143423509"><MessageCircle fill="currentColor"/><span>Chat on<br/><b>Whatsapp</b></span></a>
    </main>
  );
}
