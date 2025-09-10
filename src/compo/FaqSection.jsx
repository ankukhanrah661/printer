import React, { useState } from "react";
import "./FaqSection.css";

const faqs = [
  {
    question: "How to connect my printer to Wi-Fi?",
    answer:
      "To connect your printer to Wi-Fi, first make sure your printer is powered on. Open the printer control panel and navigate to the wireless settings. Select your Wi-Fi network, enter the password, and follow the on-screen prompts. Once connected, print a test page to ensure the connection is stable. If you face any issues, restart the printer and try again.",
  },
  {
    question: "What if my printer shows offline?",
    answer:
      "If your printer shows as offline, first ensure it is powered on and connected to the same network as your computer. Restart both the printer and the router. Check the printer’s status in the settings, make sure the latest drivers are installed, and that the printer is set as the default device. Printing a test page can confirm the issue is resolved.",
  },
  {
    question: "Do you provide setup assistance?",
    answer:
      "Yes, Printer Support provides instant setup assistance for all printer models. Our experts guide you through driver installation, wireless network setup, scanning, and printing configurations. You can reach us via phone or live chat, and we will ensure your printer is fully operational in no time.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
          >
            <button className="faq-question" onClick={() => toggleFaq(index)}>
              {faq.question}
              <span className="faq-icon">
                {activeIndex === index ? "▲" : "▼"}
              </span>
            </button>
            {activeIndex === index && (
              <div className="faq-answer">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaqSection;
