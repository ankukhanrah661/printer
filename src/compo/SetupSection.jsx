import React from "react";
import "./SetupSection.css";

const SetupSection = () => {
  return (
    <section className="setup-section">
      <div className="setup-card">
        {/* Left side - Image */}
        <div className="setup-image">
          <img
            src="https://support-printers.netlify.app/img/side-view-printer-desk-office_23-2149628827.jpg"
            alt="Printer"
          />
        </div>

        {/* Right side - Content */}
        <div className="setup-content">
          <h2>How To Setup Your Printer</h2>
          <p>
            Follow these simple steps for a smooth printer setup, driver
            installation, and wireless connection. Make sure your printer is
            compatible with your operating system and that you download the
            latest drivers from the official website.
          </p>

          <ul>
            <li>Unbox and connect your printer properly</li>
            <li>Install the latest drivers for your printer model</li>
            <li>Set up wireless or USB connection as preferred</li>
            <li>Run test prints to verify everything works correctly</li>
          </ul>

          <div className="setup-buttons">
            <button className="btn primary" onClick={()=>{
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}>Printer Setup</button>
            <a href="tel:+1-888-796-9007" className="btn secondary">More Support</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SetupSection;
