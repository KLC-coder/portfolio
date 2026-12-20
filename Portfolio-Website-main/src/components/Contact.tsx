import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Need a Website?</h4>
            <p className="contact-cta">
              Direct inquiries, project briefs, and quotes are handled on
              Telegram at{" "}
              <a
                href="https://t.me/suryog"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                t.me/suryog
              </a>
              . Share your goals and timeline to get started.
            </p>
            <h4>Telegram</h4>
            <p>
              <a
                href="https://t.me/suryog"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                t.me/suryog
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Connect</h4>
            <a
              href="https://t.me/suryog"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Telegram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Surya Pratap</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
