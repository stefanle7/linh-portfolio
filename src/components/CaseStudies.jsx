export default function CaseStudies() {
  return (
    <section className="cases wrap" id="cases">
      {/* IMC / Alo Kids */}
      <div className="case">
        <div className="case-media">
          <div className="imgs">
            <img
              src="https://static.wixstatic.com/media/adb990_6b61d0b43262404ea381ee7197898091~mv2.png/v1/fill/w_1052,h_584,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Alo%20Yoga%20Final%20Presentation.png"
              alt="Alo Kids IMC campaign"
            />
            <img
              src="https://static.wixstatic.com/media/adb990_058b65b8c88c4c27ab8400b6cfae8ba1~mv2.png/v1/fill/w_916,h_513,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/adb990_058b65b8c88c4c27ab8400b6cfae8ba1~mv2.png"
              alt="Alo Kids IMC campaign"
            />
          </div>
        </div>
        <div className="case-text">
          <span className="case-num">Integrated Marketing Communications</span>
          <h3>Alo Kids IMC Campaign</h3>
          <p>
            For this project I built out a launch campaign for Alo Kids, an idea for Alo
            Yoga moving into kids' activewear. The plan kept one message consistent across
            ads, promotions, and the in-store experience.
          </p>
          <p>
            I looked at how Lululemon, Nike, and Adidas were positioned in the athletic
            apparel market, mapped where Alo Kids could fit, and worked through a SWOT. From
            there I pitched influencer, in-store, and community ideas, with KPIs set up so
            you could actually see if they were working.
          </p>
          <div className="tags">
            <span className="tag">Omnichannel Strategy</span>
            <span className="tag">Campaign Architecture</span>
            <span className="tag">KPI Tracking</span>
          </div>
        </div>
      </div>

      {/* Fenty */}
      <div className="case">
        <div className="case-media">
          <div className="imgs">
            <img
              src="https://static.wixstatic.com/media/adb990_84f3ed0ddb1c4be5b0babc7271fa5fa1~mv2.png/v1/fill/w_916,h_520,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Fenty%20Beauty%20Group%2016%20(1).png"
              alt="Fenty Beauty analysis"
            />
            <img
              src="https://static.wixstatic.com/media/adb990_1559cdaa4b8f40c6982346eedd1bf85c~mv2.png/v1/fill/w_916,h_520,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Fenty%20Beauty%20Group%2016.png"
              alt="Fenty Beauty analysis"
            />
          </div>
        </div>
        <div className="case-text">
          <span className="case-num">Brand &amp; Market Analysis</span>
          <h3>Fenty Beauty Brand Analysis</h3>
          <p>
            I looked at how Fenty Beauty changed the makeup industry by leading with
            inclusivity and honest representation. To understand who its customers really are
            and what they care about, I used VALS and PRIZM segmentation to break down the
            audience.
          </p>
          <p>
            I mapped Fenty against MAC and Huda Beauty, went through how the brand shows up
            across digital, social, print, and video, and looked at its personality before
            suggesting some sustainability moves it could make next.
          </p>
          <div className="tags">
            <span className="tag">Market Research</span>
            <span className="tag">Consumer Insights</span>
            <span className="tag">Competitive Positioning</span>
          </div>
        </div>
      </div>

      {/* Korean Sunscreen */}
      <div className="case">
        <div className="case-media">
          <div className="imgs">
            <img
              src="https://static.wixstatic.com/media/adb990_7dfd54623eb04639b5fa73f213c21894~mv2.png/v1/fill/w_870,h_552,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/adb990_7dfd54623eb04639b5fa73f213c21894~mv2.png"
              alt="Korean sunscreen research methodology"
            />
            <img
              src="https://static.wixstatic.com/media/adb990_4d29c65c454a4d9b83d451b55d387341~mv2.png/v1/fill/w_870,h_689,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/adb990_4d29c65c454a4d9b83d451b55d387341~mv2.png"
              alt="Korean sunscreen research findings"
            />
          </div>
        </div>
        <div className="case-text">
          <span className="case-num">Primary Research &amp; Consumer Behavior</span>
          <h3>Korean Sunscreen Consumer Behavior</h3>
          <p>
            This was my own research project on why U.S. shoppers buy Korean sunscreen during
            the K-beauty boom. I built a survey of 38 people using 7-point Likert scales and
            then tested my hypotheses with logistic regression in R.
          </p>
          <p>
            The results showed product quality was the biggest reason people intended to buy,
            with exposure to Korean media starting to play a role too. For K-beauty brands
            entering the U.S., that points to leading with quality, good packaging, and staying
            true to the culture behind the product.
          </p>
          <div className="tags">
            <span className="tag">Survey Design</span>
            <span className="tag">Logistic Regression (R)</span>
            <span className="tag">Consumer Behavior</span>
          </div>
        </div>
      </div>
    </section>
  )
}
