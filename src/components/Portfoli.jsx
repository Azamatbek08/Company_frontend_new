import "./Style/portfolio.css"

function Portfolio() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <span>Logo</span>
            </div>
            <nav className="nav">
              <a href="#" className="nav-link">
                Bosh sahifa
              </a>
              <a href="#" className="nav-link">
                Kompaniya
              </a>
              <a href="#" className="nav-link">
                Bizning xizmatlar
              </a>
              <a href="#" className="nav-link active">
                Loyihalar
              </a>
            </nav>
            <div className="header-contact">
              <span className="phone">+998 99 123 45 67</span>
              <button className="contact-btn">Bog'lanish</button>
            </div>
          </div>
        </div>
      </header>

      {/* Portfolio Hero */}
      <section className="portfolio-hero">
        <div className="container">
          <div className="portfolio-hero-content">
            <h1>Bizning loyihalarimiz</h1>
            <p>
              Biz yaratgan professional veb-saytlar va mobil ilovalar bilan tanishing. Har bir loyiha o'zining noyobligi
              va innovatsion yechimlar bilan ajralib turadi.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Filter */}
      <section className="portfolio-filter">
        <div className="container">
          <div className="filter-buttons">
            <button className="filter-btn active">Barchasi</button>
            <button className="filter-btn">Veb-saytlar</button>
            <button className="filter-btn">Mobil ilovalar</button>
            <button className="filter-btn">E-commerce</button>
            <button className="filter-btn">Korporativ</button>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="portfolio-grid-section">
        <div className="container">
          <div className="portfolio-grid">
            <div className="portfolio-item featured">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=400&width=600" alt="E-commerce loyihasi" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Online do'kon</h3>
                    <p>Zamonaviy e-commerce platformasi</p>
                    <div className="portfolio-tags">
                      <span className="tag">React</span>
                      <span className="tag">Node.js</span>
                      <span className="tag">MongoDB</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Korporativ sayt" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Korporativ veb-sayt</h3>
                    <p>Professional biznes sayti</p>
                    <div className="portfolio-tags">
                      <span className="tag">Next.js</span>
                      <span className="tag">TypeScript</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Mobil ilova" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Mobil ilova</h3>
                    <p>iOS va Android uchun ilova</p>
                    <div className="portfolio-tags">
                      <span className="tag">React Native</span>
                      <span className="tag">Firebase</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Restoran sayti" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Restoran veb-sayti</h3>
                    <p>Zamonaviy restoran sayti</p>
                    <div className="portfolio-tags">
                      <span className="tag">Vue.js</span>
                      <span className="tag">Laravel</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Ta'lim platformasi" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Ta'lim platformasi</h3>
                    <p>Online o'quv tizimi</p>
                    <div className="portfolio-tags">
                      <span className="tag">Angular</span>
                      <span className="tag">Express.js</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Tibbiyot ilovasi" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Tibbiyot ilovasi</h3>
                    <p>Sog'liqni saqlash tizimi</p>
                    <div className="portfolio-tags">
                      <span className="tag">Flutter</span>
                      <span className="tag">Django</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Moliyaviy dashboard" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Moliyaviy dashboard</h3>
                    <p>Analitik va hisobot tizimi</p>
                    <div className="portfolio-tags">
                      <span className="tag">React</span>
                      <span className="tag">D3.js</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image">
                <img src="/placeholder.svg?height=300&width=400" alt="Ijtimoiy tarmoq" />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>Ijtimoiy tarmoq</h3>
                    <p>Kommunikatsiya platformasi</p>
                    <div className="portfolio-tags">
                      <span className="tag">Svelte</span>
                      <span className="tag">Socket.io</span>
                    </div>
                    <button className="view-project-btn">Loyihani ko'rish</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="portfolio-stats">
        <div className="container">
          <h2>Loyihalar statistikasi</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Yakunlangan loyihalar</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">25+</span>
              <span className="stat-label">Mamnun mijozlar</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Turli soha</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Muvaffaqiyat darajasi</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>Mijozlar fikri</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Ajoyib jamoa! Bizning veb-saytimizni professional darajada yaratdilar. Natija kutganimizdan ham
                  yaxshi bo'ldi."
                </p>
              </div>
              <div className="testimonial-author">
                <img src="/placeholder.svg?height=60&width=60" alt="Mijoz" />
                <div>
                  <h4>Akmal Karimov</h4>
                  <span>IT kompaniya direktori</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Mobil ilovamiz juda muvaffaqiyatli bo'ldi. Foydalanuvchilar dizayn va funksionallikdan juda mamnun."
                </p>
              </div>
              <div className="testimonial-author">
                <img src="/placeholder.svg?height=60&width=60" alt="Mijoz" />
                <div>
                  <h4>Nilufar Tosheva</h4>
                  <span>Startup asoschisi</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "E-commerce saytimiz orqali savdo hajmi 300% ga oshdi. Texnik qo'llab-quvvatlash ham a'lo darajada."
                </p>
              </div>
              <div className="testimonial-author">
                <img src="/placeholder.svg?height=60&width=60" alt="Mijoz" />
                <div>
                  <h4>Bobur Rahimov</h4>
                  <span>Online do'kon egasi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Sizning loyihangizni muhokama qilaylikmi?</h2>
            <p>Biz sizning g'oyalaringizni hayotga tatbiq etishga tayyormiz. Bepul maslahat olish uchun bog'laning.</p>
            <div className="cta-buttons">
              <button className="cta-btn primary">Loyiha boshlash</button>
              <button className="cta-btn secondary">Portfolio ko'rish</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>LOGO</h3>
              <p>Biz sizning biznesingiz uchun eng yaxshi veb-yechimlarni taklif etamiz</p>
              <div className="footer-contact">
                <p>📞 +998 99 123 45 67</p>
                <p>✉️ info@company.uz</p>
              </div>
            </div>
            <div className="footer-section">
              <h4>Xizmatlar</h4>
              <ul>
                <li>Veb-sayt yaratish</li>
                <li>Mobil ilovalar</li>
                <li>UI/UX Dizayn</li>
                <li>SEO optimallashtirish</li>
                <li>Texnik qo'llab-quvvatlash</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Kompaniya</h4>
              <ul>
                <li>Biz haqimizda</li>
                <li>Jamoa</li>
                <li>Loyihalar</li>
                <li>Blog</li>
                <li>Aloqa</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Qo'shimcha</h4>
              <ul>
                <li>Maxfiylik siyosati</li>
                <li>Foydalanish shartlari</li>
                <li>FAQ</li>
                <li>Yordam</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2023 Company. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Portfolio
