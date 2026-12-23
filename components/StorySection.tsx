import React from "react";

const StorySection: React.FC = () => {
  return (
    <section id="story" className="section story-section" aria-labelledby="story-heading">
      <div>
        <h2 id="story-heading">A neighborhood table</h2>
        <span className="eyebrow">Our story</span>
        <p>We opened Café Aurelia to bring simple ingredients, thoughtful cooking, and friendly hospitality together.</p>
      </div>
      <div />
    </section>
  );
};

export default StorySection;
