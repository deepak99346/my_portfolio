import React, { useState } from "react";
import emailjs from "emailjs-com";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formData, "YOUR_PUBLIC_KEY")
      .then(
        () => {
          setLoading(false);
          setStatus("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        () => {
          setLoading(false);
          setStatus("Oops! Something went wrong. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">📩 Contact Me</h2>
      <p className="contact-subtitle">
        Feel free to reach out for collaborations or just a friendly hello 👋
      </p>

      <div className="contact-container">
        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>
          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? <span className="loader"></span> : "Send Message"}
          </button>
          {status && <p className="status-message">{status}</p>}
        </form>

        {/* Personal Info */}
        <div className="contact-info">
          <h3>Contact Details</h3>
          <p>
            <FaEnvelope className="info-icon" />{" "}
            <a href="mailto:kumardeepak9523267636@gmail.com">kumardeepak9523267636@gmail.com</a>
          </p>
          <p>
            <FaPhoneAlt className="info-icon" />{" "}
            <a href="tel:+9934621067">+91-9934621067</a>
          </p>
          <p>
            <FaMapMarkerAlt className="info-icon" /> Bihta, Patna, Bihar
          </p>

          <h3>Connect with me:</h3>
          <div className="social-links">
            <a
              href="https://github.com/deepak99346"
              target="_blank"
              rel="noreferrer"
            >
              <i className="devicon-github-original colored"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/deepak-kumar-b2840b2a6/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="devicon-linkedin-plain colored"></i>
            </a>
            <a
              href="https://leetcode.com/deepak99346/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="devicon-leetcode-plain colored"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
