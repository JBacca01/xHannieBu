"use client"

import { useEffect, useRef, useState } from "react"
import "./styles.css"

declare global {
  interface Window {
    particlesJS: (id: string, config: Record<string, unknown>) => void
  }
}

export default function THVPage() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js"
    script.onload = () => {
      window.particlesJS("particles-js", {
        particles: {
          number: { value: 25, density: { enable: true, value_area: 700 } },
          color: { value: "#7c3aed" },
          shape: {
            type: "image",
            image: {
              src: "https://cdn-icons-png.flaticon.com/512/833/833472.png",
              width: 32,
              height: 32,
            },
          },
          opacity: {
            value: 0.85,
            random: true,
            anim: { enable: true, speed: 0.4, opacity_min: 0.3, sync: false },
          },
          size: { value: 20, random: true },
          move: {
            enable: true,
            speed: 1,
            direction: "bottom",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: true, mode: "push" },
            onclick: { enable: false },
            resize: true,
          },
          modes: { push: { particles_nb: 4 } },
        },
        retina_detect: true,
      })
    }
    document.body.appendChild(script)
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    const imagen = imageRef.current
    if (!audio || !imagen) return
    audio.volume = 0.3
    const handleClick = () => {
      audio.play().catch(() => {})
    }
    imagen.addEventListener("click", handleClick)
    return () => imagen.removeEventListener("click", handleClick)
  }, [])

  const galleryImages = [
    { src: "/img/1.jpeg", caption: "" },
    { src: "/img/4.jpeg", caption: "" },
    { src: "/img/3.jpeg", caption: "" },
    { src: "/img/7.jpeg", caption: "" },
    { src: "/img/5.jpeg", caption: "" },
    { src: "/img/6.jpeg", caption: "" },
    { src: "/img/8.jpeg", caption: "" },
  ]

  return (
    <>
      <audio ref={audioRef} src="/audio.mp3" />
      <div id="particles-js" />

      {/* INTRO SCREEN */}
      <section className="intro">
        <div className="contenido">
          <span className="txt texto1">xHannieBu! 🎀</span>
          <span className="txt texto2">My Princess 💗</span>
          <div className="barra">
            <div className="progreso" />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="main-wrapper">
        {/* HERO SECTION */}
        <section className="info">
          <header>
            <a href="/" aria-label="Home">
              <i className="fa-solid fa-house-user" />
            </a>
            <nav className={`header-nav ${menuOpen ? "nav-open" : ""}`}>
              <a href="#galeria" onClick={() => setMenuOpen(false)}>Gallery</a>
              <a href="#playlist" onClick={() => setMenuOpen(false)}>Playlist</a>
              <a href="#discografia" onClick={() => setMenuOpen(false)}>Music</a>
              <a href="#videos" onClick={() => setMenuOpen(false)}>Videos</a>
            </nav>
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
            </button>
          </header>

          {/* HERO BODY: text left + image right */}
          <div className="hero-body">
            <div className="hero-left">
              <div className="texto">
                <h3>@thv</h3>
                <h1>
                  TAEHYUNG{" "}
                  <i
                    className="fa-solid fa-heart corazon-latiendo"
                    style={{ color: "#ed3ac3" }}
                  />
                </h1>
                <p className="firma">{"Winter Bear, my everything"}</p>
              </div>

              
              <div className="items">
                <div className="opcion item1">
                  <h4 className="titulo-cancion">Stigma</h4>

                  <div className="spotify-wrapper">
                    <iframe
                      src="https://open.spotify.com/embed/track/3LTwMQ9kkn5VVhP3jipBlR"
                      width="100%"
                      height="232"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title="Stigma"
                    />
                  </div>
                </div>

                <div className="opcion item2">
                  <h4 className="titulo-cancion">Slow Dancing</h4>

                  <div className="spotify-wrapper">
                    <iframe
                      src="https://open.spotify.com/embed/track/5h1BN75CEh8wdSwE1xrbSe"
                      width="100%"
                      height="232"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title="Slow Dancing"
                    />
                  </div>
                </div>

                <div className="opcion item3">
                  <h4 className="titulo-cancion">Christmas Tree</h4>

                  <div className="spotify-wrapper">
                    <iframe
                      src="https://open.spotify.com/embed/track/186NCtNk1tUYS7c2DxgJ7O"
                      width="100%"
                      height="232"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title="Christmas Tree"
                    />
                  </div>
                </div>
              </div>





            </div>

            <div className="hero-right">
              <img
                ref={imageRef}
                src="/img/principal.jpeg"
                alt="Kim Taehyung"
                className="foto-principal"
              />
              <div className="spotify-lado-img">
                <a
                  href="https://open.spotify.com/playlist/4ywbrf3Aascs7oq1BPzulP?si=d42594b24f614670"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spotify"
                  title="Playlist de xHannieBu!"
                >
                  <i className="fa-brands fa-spotify icono-balanceo" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section className="gallery-section" id="galeria">
          <div className="section-header">
            <i className="fa-solid fa-camera" />
            <h2>Gallery</h2>
            <p className="section-subtitle">Moments captured in time</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <div
                className={`gallery-item gallery-item-${i + 1}`}
                key={i}
                onClick={() => setLightboxImg(img.src)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setLightboxImg(img.src)
                }}
              >
                <img src={img.src || "/placeholder.svg"} alt={img.caption} loading="lazy" />
                <div className="gallery-overlay">
                  <span>{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LIGHTBOX */}
        {lightboxImg && (
          <div
            className="lightbox"
            onClick={() => setLightboxImg(null)}
            role="dialog"
            aria-label="Image preview"
          >
            <button
              className="lightbox-close"
              onClick={() => setLightboxImg(null)}
              aria-label="Close"
            >
              <i className="fa-solid fa-xmark" />
            </button>
            <img src={lightboxImg || "/placeholder.svg"} alt="Gallery preview" />
          </div>
        )}

        {/* PLAYLIST SECTION */}
        <section className="playlist-section" id="playlist">
          <div className="section-header">
            <i className="fa-solid fa-headphones" />
            <h2>Playlist</h2>
            <p className="section-subtitle">{"Curated by xHannieBu! \uD83C\uDF80"}</p>
          </div>
          <div className="playlist-embed">
            <iframe
              style={{ borderRadius: "12px" }}
              src="https://open.spotify.com/embed/playlist/4ywbrf3Aascs7oq1BPzulP?utm_source=generator&theme=0"
              width="100%"
              height="452"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Playlist xHannieBu!"
            />
          </div>
        </section>

        {/* DISCOGRAPHY */}
        <section className="discography-section" id="discografia">
  <div className="section-header">
    <i className="fa-solid fa-compact-disc" />
    <h2>Discography</h2>
    <p className="section-subtitle">Solo albums and singles</p>
  </div>

  <div className="album-container">
    <div className="album-card single-centered">
      <div className="album-badge">Single</div>
      <h3 className="album-title">Layover</h3>
      <p className="album-year">2023</p>

      <iframe
        style={{ borderRadius: "12px" }}
        src="https://open.spotify.com/embed/album/7ixOAT89NSsgUITYc5ByB5?utm_source=generator"
        width="100%"
        height="352"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Layover"
      />
    </div>
  </div>
</section>


        {/* VIDEOS SECTION */}
        <section className="videos-section" id="videos">
          <div className="section-header">
            <i className="fa-solid fa-play" />
            <h2>Videos</h2>
            <p className="section-subtitle">Music videos and performances</p>
          </div>
          <div className="videos-grid">
            <div className="video-card">
              <div className="video-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/l_wM4RVlJ_w?si=RWMI7p9nBXovxtp0"
                  title="Slow Dancing MV"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="video-info">
             
              </div>
            </div>
            <div className="video-card">
              <div className="video-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/6FmRxdhMXoI?si=iMltLAYr3NZ-vmH"
                  title="FRI(END)S MV"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="video-info">
      
              </div>
            </div>
            <div className="video-card">
              <div className="video-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/hwlo0ijP7Rk?si=VI1_WVsof1YdlKeX"
                  title="Winter Bear MV"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="video-info">
              
              </div>
            </div>
            <div className="video-card">
              <div className="video-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/wEsAEkinPoA"
                  title="Christmas Tree MV"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="video-info">
              
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-section">
          <div className="section-header">
            <i className="fa-solid fa-star" />
            <h2>About V</h2>
            <p className="section-subtitle">Kim Taehyung in numbers</p>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <i className="fa-brands fa-instagram" />
              <span className="stat-number">70M+</span>
              <span className="stat-label">Instagram Followers</span>
            </div>
            <div className="stat-card">
              <i className="fa-solid fa-cake-candles" />
              <span className="stat-number">Dec 30</span>
              <span className="stat-label">Birthday (1995)</span>
            </div>
            <div className="stat-card">
              <i className="fa-solid fa-music" />
              <span className="stat-number">Layover</span>
              <span className="stat-label">Solo Album (2023)</span>
            </div>
            <div className="stat-card">
              <i className="fa-solid fa-heart" />
              <span className="stat-number">Borahae</span>
              <span className="stat-label">I Purple You</span>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote-section">
          <div className="quote-content">
            <i className="fa-solid fa-quote-left quote-icon" />
            <blockquote>
              {
                '"Purple is the last color of the rainbow. Purple means I will trust and love you for a long time."'
              }
            </blockquote>
            <cite>{"- Kim Taehyung (V)"}</cite>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="site-footer">
          <div className="footer-content">
            <div className="footer-social">
              <a
                href="https://www.instagram.com/thv/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram" />
              </a>
              <a
                href="https://open.spotify.com/playlist/4ywbrf3Aascs7oq1BPzulP?si=d42594b24f614670"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify"
              >
                <i className="fa-brands fa-spotify" />
              </a>
              <a
                href="https://www.youtube.com/@V_ofBTS"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fa-brands fa-youtube" />
              </a>
            </div>
            <div className="footer-divider" />
            <p className="footer-credit">
              {"By. xChikyBu! 💎"}
            </p>
            
          </div>
        </footer>
      </div>
    </>
  )
}
