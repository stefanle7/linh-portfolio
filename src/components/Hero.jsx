import heroPhoto from '../assets/linh-hero.png'
import Tracklist from './Tracklist.jsx'

const RESUME_URL =
  'https://32ab7bc4-69c7-45f6-85f6-281ddb8e2a0c.filesusr.com/ugd/adb990_e210484425f5424daa776bc99519460d.pdf'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-center">
          <div className="star">&#10038;</div>
          <p className="eyebrow">Marketing &middot; Content &middot; Brand Storytelling</p>
          <h1>Bringing <em>ideas</em><br />to life —</h1>
          <p>
            Hi, I'm Linh — a marketing graduate from San Jose State University with a passion
            for storytelling, creativity, and making things look good. From social campaigns
            and content creation to event planning and photography, I love bringing ideas to
            life in ways that feel both intentional and human.
          </p>
          <div className="btn-row">
            <a href="#cases" className="btn pink">View My Work</a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn">Resume</a>
            <a href="#contact" className="btn">Get In Touch</a>
          </div>
          <div className="scroll-cue">Keep Scrolling &darr;</div>
        </div>
        <div className="hero-side">
          <img src={heroPhoto} alt="Linh Chung" />
        </div>
      </div>

      <div className="about" id="about">
        <div className="wrap about-grid">
          <div className="about-text">
            <p className="eyebrow" style={{ marginBottom: '18px' }}>About Me</p>
            <h2>Bridging the <em>gap</em> between strategy &amp; <em>story</em></h2>
            <p>
              I've gained hands-on experience in marketing, human resources, and leadership
              through roles at Ryzen Solutions, Embracing You Inc., and Alpha Kappa Psi —
              managing social platforms, creating purpose-driven content, and leading
              recruitment and promotional efforts. I bring both the data and the design to
              every project.
            </p>
            <p>
              On a personal level, I'm a girl who loves matcha, traveling to new cities for
              fresh perspective, and picking up new hobbies — lately snowboarding and building
              my jewelry collection.
            </p>
          </div>
          <Tracklist />
        </div>
      </div>
    </section>
  )
}
