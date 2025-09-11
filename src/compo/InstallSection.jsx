import React from "react";
import "./InstallSection.css";

const InstallSection = () => {
  return (
    <section className="install-section">
      <div className="install-card">
        <div className="install-content">
          <h2>Install New Printer Effortlessly</h2>
          <p>
            Follow our simple guide to install a new printer quickly and easily.
            Whether you’re connecting via USB or setting up a wireless
            connection, we provide step-by-step instructions to get your printer
            up and running without hassle.
          </p>

          <ul>
            <li>
              Download the official printer software from the manufacturer’s
              website
            </li>
            <li>
              Connect your printer via USB or configure it for wireless
              networking
            </li>
            <li>Install the ink or toner cartridges carefully</li>
            <li>
              Run the printer setup utility to configure print and scan settings
            </li>
            <li>
              Print a test page to ensure everything is working perfectly
            </li>
          </ul>

          <a href="tel:+1-888-796-9007" className="btn primary">Contact Us To Check Status</a>
        </div>

        <div className="install-image">
          <img
            src="https://support-printers.netlify.app/img/e8863dda-ef0e-41b8-903f-2f8e17afc599Printer%20Installation%20Services%20in%20Coimbatore.webp"
            alt="Printer installation service"
          />
        </div>
      </div>
    </section>
  );
};

export default InstallSection;
