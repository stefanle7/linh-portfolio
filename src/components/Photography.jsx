import { useRef } from 'react'

const portraits = [
  ['adb990_40d94fb8745e4df4ac19fd502d802ade', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_b88d5a0ed58d4de5ace1dfee19ec5d3c', 'fill', 'w_960,h_1280,fp_0.47_0.48,q_90', 'jpg'],
  ['adb990_699c2f8a0bc84adfb42c9254305a3929', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_b110383338a547cfb7e1c3c321f90aca', 'fit', 'w_960,h_1280,q_90', 'png'],
  ['adb990_97fffed8b48746059e0486bfa2d72f72', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_aa1dd6c238fb4537bfe912103283068d', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_d93d941539d74e4a8ad79e9bc7903f05', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_d23f6b95a41548b0bae96fdae469cf93', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_fd215cac909c44789f6fe044794b5a41', 'fit', 'w_960,h_1280,q_90', 'png'],
  ['adb990_c243d948235c4ad6a9e89adab69c18cb', 'fit', 'w_960,h_1280,q_90', 'jpg'],
]
const events = [
  ['adb990_e6a66b96c40346249ebc22b12ac27340', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_219cd443741246eea18496f5ce45abde', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_e7d6a5a69c9a4ae5822302d96650110e', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_ef5f6bb603f94237a408669263f1795a', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_f1b25470cb0e49358356d5df32eeb870', 'fit', 'w_960,h_1280,q_90', 'jpg'],
  ['adb990_ef8f0943629d452e855f0e59240123bb', 'fit', 'w_960,h_1280,q_90', 'jpeg'],
  ['adb990_48d08a9deb6b4269b16be40ab82fa06b', 'fit', 'w_960,h_1280,q_90', 'jpeg'],
  ['adb990_beccc348b2f7423f966a6366941f6c6c', 'fit', 'w_960,h_1280,q_90', 'jpeg'],
]
const headshots = [
  ['adb990_cd52cc51e2f447678d16435ae80e4fb2', 'fill', 'w_960,h_1280,fp_0.51_0.42,q_90', 'jpg'],
  ['adb990_63e03e745feb4ed6853ed015b98a82b0', 'fill', 'w_960,h_1280,fp_0.47_0.43,q_90', 'jpg'],
  ['adb990_9f8d0abda4f74b6a9cbdbfcea4c8167a', 'fill', 'w_960,h_1280,fp_0.49_0.41,q_90', 'jpg'],
  ['adb990_2800b191f81b4e628e6c29f92c2ada15', 'fill', 'w_960,h_1280,fp_0.5_0.44,q_90', 'jpeg'],
  ['adb990_19038bde6cbc4e2ea46bd1571dc5fcec', 'fill', 'w_960,h_1280,fp_0.51_0.39,q_90', 'jpg'],
]

const url = ([id, mode, params, ext = 'jpg']) =>
  `https://static.wixstatic.com/media/${id}~mv2.${ext}/v1/${mode}/${params},enc_avif,quality_auto/${id}~mv2.${ext}`

function Slider({ items, alt }) {
  const ref = useRef(null)
  const scroll = (dir) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <div className="slider">
      <button className="slider-btn prev" onClick={() => scroll(-1)} aria-label="Previous photos">&#8249;</button>
      <div className="slider-track" ref={ref}>
        {items.map((it) => (
          <img key={it[0]} src={url(it)} alt={alt} loading="lazy" />
        ))}
      </div>
      <button className="slider-btn next" onClick={() => scroll(1)} aria-label="Next photos">&#8250;</button>
    </div>
  )
}

export default function Photography() {
  return (
    <section className="photo" id="photo">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Behind the Lens</p>
          <h2><em>Photography</em></h2>
          <p>
            A bit of what I shoot, from portraits and events to headshots.
          </p>
        </div>

        <div className="photo-cat">Graduations &amp; Portraits</div>
        <Slider items={portraits} alt="Portrait" />

        <div className="photo-cat">Event Photography — Alpha Kappa Psi</div>
        <Slider items={events} alt="Event" />

        <div className="photo-cat">Professional Headshots</div>
        <Slider items={headshots} alt="Headshot" />

        <div className="resume-cta">
          <a href="https://www.instagram.com/luvbylinh" target="_blank" rel="noreferrer" className="btn pink">Instagram</a>
        </div>
      </div>
    </section>
  )
}
