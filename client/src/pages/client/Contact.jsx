import React from "react";
import Footer from "./Footer";
import Header from "./Header";
import "../../assets/css/client/Contact.css";
import { Send, Smartphone, MapPin,Facebook,MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <div>
      <Header />
      <div className="hero-section_p">
        <div className="section-part">
          <div className="section-heading2">
            <h2>Let’s Connect</h2>
          </div>
          <div className="section-heading3">
            <h3>We’d love to hear from you reach out for inquiry</h3>
          </div>
          <div className="section-inner-line-space"></div>
        </div>
        <div className="section-content">
          <div className="content-1">
            <Send />
            <p>
              <a href="mailto:info.zeenatbutton@gmail.com">
                info.zeenatbutton@gmail.com
              </a>
            </p>
          </div>
          <div className="content-2">
            <Smartphone />
            <p>
              (+91 ) 99604 50823 <br />
              (+91 ) 90220 89220
            </p>
          </div>
          <div className="content-3">
            <MapPin />
            <p>
              <span>
                GR Floor, Shop No.58 Milkat No.B/142/58, Alif Plaza, At-Kanodar,
                Banaskantha-385520.
              </span>
            </p>
          </div>
        </div>
      </div>

      <section className="contact-page">
        <div className="container">
          <div className="contact-left">
            <p className="pretitle">Let’s</p>
            <h1 className="title">Get In Touch</h1>

            <div className="desc">
              <p>
                Whether you’re searching for premium crystal, metallic, or
                embroidered buttons, or need expert guidance in selecting the
                right designs for your collection, our team is here to help.
              </p>

              <p>
                Reach out to us for product inquiries, bulk orders, pricing, or
                any custom design requirements. You can call, email, or visit us
                at our location.
              </p>

              <p>Let’s create fashion that inspires, together.</p>
            </div>

            <div className="socials">
              <a className="social-btn fb" href="#" aria-label="Facebook">
                <Facebook />
              </a>

              <a className="social-btn wa" href="#" aria-label="WhatsApp">
                 <MessageCircle />
              </a>
            </div>
          </div>

          <div className="contact-right">
            <div className="form-card">
              <form
                className="contact-form"
              >
                <input type="text" placeholder="Name" className="input" />
                <input type="text" placeholder="Contact No" className="input" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="input"
                />
                <textarea
                  placeholder="Message"
                  className="textarea"
                  rows="6"
                ></textarea>

                <div className="form-footer">
                  <button type="submit" className="submit-btn">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;

