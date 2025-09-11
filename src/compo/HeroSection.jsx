import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./HeroSection.css";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const brands = [
  { name: "HP", logo: "https://support-printers.netlify.app/img/HP_logo_630x630.png" , link:"/hp/search" },
  { name: "Brother", logo: "https://support-printers.netlify.app/img/Brother-Logo.png" , link:"/brother/search" },
  { name: "Canon", logo: "https://support-printers.netlify.app/img/logo_01.png" , link:"/canon/search" },
  { name: "Epson", logo: "https://support-printers.netlify.app/img/Epson-Logo.png" , link:"/epson/search" },
];

const HeroSection = () => {
const his=  useHistory()
  // const [showPopup, setShowPopup] = useState(false);
  // const [loading, setLoading] = useState(false);
  // const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  //   driver: "",
  //   phone: "",
  //   address: "",
  // });

  // handle input change
  // const handleChange = (e) => {
  //   setFormData({ ...formData, [e.target.name]: e.target.value });
  // };

  // send email
  // const sendEmail = (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   emailjs
  //     .send(
        
  //        "service_pda5sg8",     // replace with EmailJS Service ID
  //     "template_837omcg",    // replace with EmailJS Template ID
  //     formData,
  //       "TfJTG09U1Vw5CJzlL"
  //     )
  //     .then(
  //       () => {
  //         // simulate loading for 5 sec before error redirect
  //         setTimeout(() => {
           
  //           window.location.href = "/driver-error";
  //         }, 5000);
  //       },
  //       (error) => {
  //         console.error("FAILED...", error);
  //         setTimeout(() => {
           
  //           window.location.href = "/driver-error";
  //         }, 5000);
  //       }
  //     );
  // };

  return (
    <>
      <section className="hero">
        <div className="overlay">
          <h3 className="subtitle">Printer Setup</h3>
          <h1 className="title">Select Printer Brand</h1>
          <p className="desc">Select your printer model</p>

          <div className="card-container">
            {brands.map((brand, index) => (
              <div className="card" key={index}>
                <div className="card-img">
                  <img src={brand.logo} alt={brand.name} />
                </div>
                <button
                  className="btn btn-warning btn-block py-2"
                  onClick={() => his.push(brand.link)}
                >
                  Printer Setup
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="help-section">
        <h2 className="help-title">Need Help For Printer & Scanner</h2>
        <a href="tel:+1-888-796-9007" className="help-btn">
        <i class="fa fa-phone"></i>  Call For Instant Assistance
        </a>
      </section>

      {/* Popup */}
      {/* {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            

            {loading ? (
              <div className="loading text-center">
                <div className="loader"></div>
                                    <h3>Downloading Driver...</h3>
                                    <p>Please wait, this may take a few moments.</p>
              </div>
            ) : (
              <>

              <button className="close-btn" onClick={() => setShowPopup(false)}>
              ✖
            </button>
              
              <form onSubmit={sendEmail}>
                <h2>Download Printer Driver</h2>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="driver"
                  placeholder="Enter driver model"
                  value={formData.driver}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter your phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="address"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                  
                ></textarea>
                <button type="submit" className="submit-btn">
                  Download Driver
                </button>
              </form>
              </>
            )}
          </div>
        </div>
      )} */}
    </>
  );
};

export default HeroSection;
