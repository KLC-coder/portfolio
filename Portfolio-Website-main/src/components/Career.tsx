import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>PixelCraft Digital Studio — Remote</h5>
              </div>
              <h3>May 2025 – Aug 2025</h3>
            </div>
            <ul className="career-bullets">
              <li>
                Assisted in building and launching responsive landing pages for
                small businesses using modern front-end layouts and clean
                HTML/CSS/JS.
              </li>
              <li>
                Integrated AI-assisted prototyping and copy refinement workflows
                to speed up initial design mockups and client revision cycles.
              </li>
              <li>
                Optimized page layouts for mobile devices, navigation clarity,
                and fast load times across desktop and smartphone browsers.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
