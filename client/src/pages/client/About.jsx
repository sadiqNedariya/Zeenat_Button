import React from 'react'
import Header from './Header'
import Footer from './Footer'
import "../../assets/css/client/About.css";
import { Wrench,Rocket,Box,Crop } from 'lucide-react';



const About = () => {
  return (
    <div>
      <Header/>
      
      <div className="about-section_1">
        <div className="left-section">
          <div className="header-section">
            <h1>About Zeenat Button</h1>
            <p>Established with a passion for delivering high-quality buttons and garment accessories,<strong> Zeenat Button</strong> has become a trusted name for fashion designers, boutiques, wholesalers, and garment manufacturers across India. Located in Gujarat, we specialize in a wide variety of buttons that combine durability, elegance, and modern design.</p>
            <p><span>Our team works with premium-grade materials including glass, crystal, metal, and brass to create buttons that enhance every garment with style and sophistication. Whether it’s for ethnic wear, casual wear, or high-end fashion, <strong>Zeenat Button</strong> ensures unmatched quality, variety, and craftsmanship.</span></p>
          </div>
          <div className="rating-section">
            <div className="rating_1"><p><span>1000+</span></p><h5>Designs Available</h5></div>
            <div className="rating_2"><p><span>10+</span></p><h5>Years Experience</h5></div>
            <div className="rating_3"><p><span>500+</span></p><h5>Happy Clients</h5></div>
          </div>
        </div>
        <div className="right-section">
          <div className="image-section">
            <img src="https://zeenatbutton.in/wp-content/uploads/2025/10/about-zeenat-buttons.jpeg" alt="" />
          </div>
        </div>
      </div>

      <div className="about_section_2">
        <div className="highlight">
          <div className="mission-left">
            <h1>Mission</h1>
            <p>To empower designers, boutiques, and manufacturers with access to premium-quality buttons at competitive wholesale prices – helping them create garments that stand out with fine detailing.</p>
          </div>
          <div className="vision-right">
            <h1>Vision</h1>
            <p>To become India’s most recognized and trusted brand in <strong>kurta and garment button wholesale</strong>, known for excellence, variety, and innovation.</p>
          </div>
        </div>
      </div>

      <div className="about_section_3">
        <div className="quality-section">
          <div className="left-img-section">
            <img src="https://zeenatbutton.in/wp-content/uploads/2025/10/GST_certificate_zeenat_button.png" alt="" />
          </div>
        </div>
        <div className="trust-section">
          <div className="right-content-section">
            <h1>Our Journey of Crafting Quality and Trust</h1>
            <div className="inner-line"></div>
            <p>Founded in 2016, <strong>Zeenat Button</strong> began as a small button supplier serving local markets. Over the years, our passion for fashion detailing and precision manufacturing has helped us grow into one of India’s most trusted names in <strong>wholesale kurta buttons</strong>.</p>
            <p><span>With every order, we strive to bring together craftsmanship, reliability, and affordability – making us the preferred choice for <strong>retailers, boutiques, and garment factories</strong>nationwide.</span></p>
            <div className="info-section">
              <p>
                <ul>
                  <li><strong>GST Number</strong>: 24HWMPK6948C1Z6</li>
                  <li><strong>Firm Name</strong>: R.K. Button</li>
                  <li><strong>Date of Issue</strong>: 27th Oct 2020</li>
                  <li><strong>Registered Address</strong>:</li>
                  <li>Ground Floor, Shop No.58 Milkat No.B/142/56, Alif Plaza, Kanodar Highway ,Banaskanthta,Gujarat- 385520</li>
                  <li><strong>Authorized Signatory</strong>: Rashid Ilyas Kharavala</li>
                </ul>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="about_section_4">
        <div className="accessories-section">
          <h3>Specialists in Fashion Buttons & Accessories</h3>
          <p>At <strong>Zeenat Button</strong>, our product range reflects innovation and commitment to excellence in the garment accessories industry.</p>
        </div>

        <div className="card-section">
          <div className="card_1">
            <div className="icon"><Rocket /></div>
            <h4><span>Expert Craftmenship</span></h4>
            <p>Skilled artisans create finely crafted buttons with attention to detail and modern finishing.</p>
          </div>
          <div className="card_2">
             <div className="icon"> <Crop /></div>
            <h4><span>Custom Design Solutions</span></h4>
            <p>From trendy to traditional, we provide tailored button designs to suit different styles of garments.</p>
          </div>
          <div className="card_3">
            <div className="icon"> <Box /></div>
            <h4><span>Quality Materials Used</span></h4>
            <p>Only premium materials like crystal, glass, brass, and chrome-plated metals are used for long-lasting durability.</p>
          </div>
          <div className="card_4">
            <div className="icon"> <Wrench /></div>
            <h4><span>Reliable Supply</span></h4>
            <p>With a strong production capacity and timely delivery, we ensure businesses always get their supplies on time.</p>
          </div>
        </div>
      </div>

       <div className="about-section_5">
        <div className="style-section-part">
          <img src="https://zeenatbutton.in/wp-content/uploads/2025/09/top-divider.png" alt="" />
          <h3>Let’s Style Together</h3>
          <p>Whether you’re a designer, a boutique, or a manufacturer, Zeenat is here to elevate your creations with our premium stylist buttons. Partner with us to redefine men’s fashion accessories.</p>
          <a href="/contact">Get in Touch</a>
          <img src="https://zeenatbutton.in/wp-content/uploads/2025/09/bottom-divider.png" alt="" />
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default About
