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
                <h4>Lead Consultant (Application)</h4>
                <h5>Central Provident Fund Board – Singapore</h5>
              </div>
              <h3>2021 – NOW</h3>
            </div>
            <p>
              Lead development and support of enterprise BPMS applications.
              Provide architecture guidance and technical leadership. Specialize
              in PEGA platform solutions for large-scale government systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
