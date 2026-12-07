import { Mail, MapPin, Phone, Send } from "lucide-react";

export function About() {
  return (
    <main>
      <section className="page-banner"><p className="eyebrow">OUR STORY</p><h1>Elegance, with intention.</h1></section>
      <section className="about-section"><img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85" alt="Nami's Collection boutique" /><div><p className="eyebrow">NAMI'S COLLECTION</p><h2>Designed for modern women.</h2><p>Born from a love of graceful fashion and thoughtful details, Nami's Collection brings together pieces that move effortlessly through every part of a woman's life.</p><p>We focus on timeless cuts, refined palettes and quality fabrics, creating a wardrobe that feels personal, versatile and enduring.</p></div></section>
    </main>
  );
}

export function Contact() {
  return (
    <main>
      <section className="page-banner"><p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p><h1>Get in Touch</h1></section>
      <section className="contact-section"><div className="contact-info"><h2>Visit or contact us</h2><p><MapPin /> 24 Fashion Avenue, Gulberg III, Lahore</p><p><Phone /> +92 300 1234567</p><p><Mail /> hello@namiscollection.com</p></div><form className="contact-form" onSubmit={e => { e.preventDefault(); alert("Thank you! Your message has been received."); }}><label>Name<input required /></label><label>Email<input type="email" required /></label><label>Message<textarea rows="5" required /></label><button className="button primary" type="submit">Send Message <Send size={16} /></button></form></section>
    </main>
  );
}
