import { useState } from "react";

function AboutMe() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="my-8 font-mono">
      <h2 className="text-2xl font-bold text-purple-800">About Me</h2>
      <p>I am a passionate web developer...</p>
      {showMore && <p>But if you ask me on a deeper level, I enjoy configuring networks rather than coding. Both have a bit of similarities,
        but they have massive differences too. As a network major, I find "debugging" the internet a fun and purposeful thing to do.
        Not only that, but I get to practice a bit of cybersecurity as well.</p>}
      <button 
        onClick={() => setShowMore(!showMore)} 
        className="mt-2 px-4 py-2 bg-purple-800 text-white rounded">
        {showMore ? "Show Less" : "Show More"}
      </button>
    </section>
  );
}

export default AboutMe;
