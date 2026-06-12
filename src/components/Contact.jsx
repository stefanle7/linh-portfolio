const RESUME_URL =
  'https://32ab7bc4-69c7-45f6-85f6-281ddb8e2a0c.filesusr.com/ugd/adb990_e210484425f5424daa776bc99519460d.pdf'

export default function Contact() {
  return (
    <section className="contact wrap" id="contact">
      <p className="eyebrow">Let's Connect</p>
      <h2>Contact <em>Me</em></h2>
      <p>
        I'm always looking for new and exciting opportunities. Whether you have a project in
        mind or just want to say hello, let's connect.
      </p>
      <div className="links">
        <a href="mailto:linhchung2003@gmail.com" className="btn pink">Email Me</a>
        <a href="https://www.linkedin.com/in/linh-n-chung/" target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn">Resume</a>
      </div>
    </section>
  )
}
