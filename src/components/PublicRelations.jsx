export default function PublicRelations() {
  return (
    <section className="pr wrap" id="pr">
      <div className="sec-head">
        <p className="eyebrow">Ryzen Solutions</p>
        <h2>Corporate Communications &amp; <em>Social Media</em></h2>
        <p>
          I ran Ryzen Solutions' LinkedIn and Instagram, handling everything from picking
          topics and writing posts to designing the visuals and hitting publish. The goal
          was to give the company a clear voice and reach the people it wanted to hire.
        </p>
      </div>
      <div className="pr-cards">
        <div className="pr-card">
          <div className="ph">
            <img
              src="/ryzen-linkedin.png"
              onError={(e) => {
                e.currentTarget.src =
                  'https://static.wixstatic.com/media/adb990_fbc87738b1ad483a9948e52102da25ce~mv2.png/v1/fill/w_706,h_276,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/The%20Important%20Things%20To%20Pay%20Attention%20To.png'
              }}
              alt="Ryzen Solutions LinkedIn articles"
            />
          </div>
          <div className="body">
            <span className="kicker">LinkedIn · Thought Leadership</span>
            <h3>Writing for LinkedIn</h3>
            <p>
              I researched, wrote, and published articles and posts on Ryzen Solutions'
              LinkedIn page. The idea was to take what the team already knew and turn it
              into posts worth reading, so the company looked like a place people would
              want to work with or work for. The articles have reached over 2,000
              impressions on LinkedIn.
            </p>
            <div className="tags">
              <span className="tag">Copywriting</span>
              <span className="tag">Employer Branding</span>
              <span className="tag">LinkedIn</span>
            </div>
          </div>
        </div>
        <div className="pr-card">
          <div className="ph">
            <img
              src="/ryzen-instagram.png"
              onError={(e) => {
                e.currentTarget.src =
                  'https://static.wixstatic.com/media/adb990_21ce3a1327c94486aaa7ebd359ff3e80~mv2.png/v1/fill/w_976,h_550,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Skincare.png'
              }}
              alt="Ryzen Solutions Instagram content"
            />
          </div>
          <div className="body">
            <span className="kicker">Instagram · Content Strategy</span>
            <h3>Building the Instagram</h3>
            <p>
              I planned and made the Instagram content, taking the more technical side of the
              business and turning it into posts people could actually follow. It kept the
              brand sounding consistent and approachable, and gave the page a reason to grow.
            </p>
            <div className="tags">
              <span className="tag">Content Creation</span>
              <span className="tag">Community Building</span>
              <span className="tag">Instagram</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
