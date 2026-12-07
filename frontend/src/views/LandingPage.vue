<template>
  <div>
    <!-- NAVBAR -->
    <nav class="navbar">
      <div class="navbar-container">
        <!-- Logo -->
        <div class="logo">Eventify</div>

        <!-- Menu Navigasi -->
        <ul class="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <!-- CTA Button -->
        <button @click="showLogin = true" class="btn-cta">
          Daftar / Login
        </button>
      </div>
    </nav>

    <!-- HERO -->
    <section class="hero">
      <div class="overlay"></div>
      <div class="hero-content">
        <h1>See It. Join It. Love It.</h1>
        <p>Temukan event, seminar, dan konferensi terbaik di kotamu 🎉</p>
        <button @click="showLogin = true" class="btn-primary">
          Mulai Sekarang
        </button>

        <!-- Scroll Down Button -->
        <div class="scroll-down" @click="scrollToAbout">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 16.5l-6-6 1.41-1.42L12 13.67l4.59-4.59L18 10.5l-6 6z"
            />
          </svg>
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="about">
      <h2>Tentang Kami</h2>
      <div class="about-container">
        <!-- Kolom kiri (gambar) -->
        <div class="about-image">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
            alt="Tentang Kami"
          />
        </div>

        <!-- Kolom kanan (teks) -->
        <div class="about-text">
          <p>
            Eventify adalah platform untuk menemukan dan mengelola event. Dari
            konser musik, seminar, hingga workshop — semua ada di sini! ✨
          </p>
          <p>
            Kami percaya bahwa setiap orang berhak mendapatkan pengalaman event
            terbaik, dengan cara mudah menemukan informasi, mendaftar, dan ikut
            serta.
          </p>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section id="features" class="features">
      <h2>Fitur Utama</h2>
      <div class="features-grid">
        <div class="feature-card">
          <span class="feature-icon">🔍</span>
          <h3>Cari Event</h3>
          <p>Temukan event terbaru sesuai minatmu dengan mudah.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon">📅</span>
          <h3>Detail Lengkap</h3>
          <p>Lihat lokasi, tanggal, dan deskripsi event dengan jelas.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon">⚡</span>
          <h3>Registrasi Cepat</h3>
          <p>Daftar event hanya dalam beberapa klik saja.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon">🔔</span>
          <h3>Notifikasi Update</h3>
          <p>Dapatkan pemberitahuan jika ada perubahan event.</p>
        </div>
      </div>
    </section>

    <!-- EVENTS -->
    <section class="events">
      <h2>Upcoming Events</h2>
      <div class="event-grid">
        <EventCard
          v-for="event in events"
          :key="event._id"
          :event="event"
          @detail="showDetail"
        />
      </div>
    </section>

    <!-- SCHEDULE -->
    <section class="schedule">
      <h2>Jadwal Event</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="time">10:00</div>
          <div class="content">
            <h3>Registrasi Peserta</h3>
            <p>Peserta melakukan registrasi di meja utama.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="time">11:00</div>
          <div class="content">
            <h3>Opening Ceremony</h3>
            <p>Pembukaan acara oleh MC & sambutan panitia.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="time">13:00</div>
          <div class="content">
            <h3>Keynote Speaker</h3>
            <p>Pemaparan materi oleh pembicara utama.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="time">15:00</div>
          <div class="content">
            <h3>Networking Session</h3>
            <p>Kesempatan untuk saling mengenal & diskusi.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="contact">
      <h2>Hubungi Kami</h2>
      <div class="contact-container">
        <!-- Info Kontak -->
        <div class="contact-info">
          <p><span class="icon">📧</span> support@eventify.com</p>
          <p><span class="icon">📞</span> +62 812-3456-7890</p>
          <p><span class="icon">📍</span> Jakarta, Indonesia</p>
        </div>

        <!-- Form Kontak -->
        <form class="contact-form">
          <input type="text" placeholder="Nama Anda" required />
          <input type="email" placeholder="Email Anda" required />
          <textarea rows="4" placeholder="Pesan Anda" required></textarea>
          <button type="submit">Kirim Pesan</button>
        </form>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
      <p>&copy; 2025 Eventify. All rights reserved.</p>
    </footer>

    <!-- LOGIN MODAL -->
    <div v-if="showLogin" class="modal-overlay" @click.self="showLogin = false">
      <div class="modal">
        <h2>Login</h2>
        <input v-model="email" type="email" placeholder="Email" />
        <input v-model="password" type="password" placeholder="Password" />
        <button @click="handleLogin">Login</button>

        <!-- Tambahan teks -->
        <p class="auth-text">
          Belum punya akun?
          <a href="#" @click.prevent="goRegister">Register</a> |
          <a href="#" @click.prevent="goAdminLogin">Login admin</a>
        </p>

        <button class="close-btn" @click="showLogin = false">Close</button>
      </div>
    </div>

    <!-- EVENT DETAIL MODAL -->
    <div
      v-if="selectedEvent"
      class="modal-overlay"
      @click.self="selectedEvent = null"
    >
      <div class="modal detail-modal">
        <img :src="selectedEvent.image || defaultImage" alt="event" />
        <h2>{{ selectedEvent.title }}</h2>
        <p><strong>Tanggal:</strong> {{ formatDate(selectedEvent.date) }}</p>
        <p><strong>Lokasi:</strong> {{ selectedEvent.location }}</p>
        <p class="desc">{{ selectedEvent.description }}</p>
        <button class="close-btn" @click="selectedEvent = null">Tutup</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import EventCard from "../components/EventCard.vue";

export default {
  components: { EventCard },
  data() {
    return {
      events: [],
      showLogin: false,
      email: "",
      password: "",
      selectedEvent: null,
      defaultImage: "https://via.placeholder.com/600x300.png?text=Event+Detail",
    };
  },
  async mounted() {
    const res = await axios.get("http://localhost:5000/api/events");
    this.events = res.data;
  },
  methods: {
    handleLogin() {
      if (!this.email || !this.password) {
        alert("Isi email dan password!");
        return;
      }
      if (this.email.includes("admin@")) {
        this.$router.push("/admin");
      } else {
        this.$router.push("/customer");
      }
      this.showLogin = false;
      this.email = "";
      this.password = "";
    },
    showDetail(event) {
      this.selectedEvent = event;
    },
    formatDate(dateStr) {
      if (!dateStr) return "TBA";
      const date = new Date(dateStr);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    },
    scrollToAbout() {
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" });
      }
    },

    // 👉 method tambahan
    goRegister() {
      this.showLogin = false;
      this.$router.push("/register"); // nanti bikin page register
    },
    goAdminLogin() {
      this.showLogin = false;
      this.$router.push("/admin"); // langsung ke admin
    },
  },
};
</script>

<style scoped>
/* NAVBAR */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 2000;
}
.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-weight: bold;
  font-size: 1.5rem;
  color: #7b2ff7;
}
.nav-links {
  display: flex;
  gap: 20px;
  list-style: none;
}
.nav-links li a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
}
.nav-links li a:hover {
  color: #ff4081;
}
/* CTA di Navbar */
.btn-cta {
  background: linear-gradient(135deg, #7b2ff7, #f107a3);
  color: white;
  padding: 8px 18px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}
.btn-cta:hover {
  background: linear-gradient(135deg, #5e21c6, #c10685);
}

/* HERO */
.hero {
  height: 100vh;
  background: url("https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80")
    no-repeat center center/cover;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 600px;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 20px;
}

.hero p {
  font-size: 1.2rem;
  margin-bottom: 30px;
}

/* Button utama di Hero */
.btn-primary {
  background: linear-gradient(135deg, #7b2ff7, #f107a3);
  padding: 12px 25px;
  border: none;
  color: white;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-primary:hover {
  background: linear-gradient(135deg, #5e21c6, #c10685);
  transform: translateY(-2px);
}

/* Scroll Down Button */
.scroll-down {
  margin-top: 40px;
  cursor: pointer;
  animation: bounce 1.5s infinite;
  transition: transform 0.3s ease;
}
.scroll-down:hover {
  transform: scale(1.2);
}

/* Animasi bounce */
@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(8px);
  }
  60% {
    transform: translateY(4px);
  }
}

/* ABOUT */
.about {
  padding: 60px 20px;
  text-align: center;
}

.about h2 {
  margin-bottom: 30px;
}

.about-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
  text-align: left;
}

.about-image img {
  width: 100%;
  max-width: 400px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.about-text {
  flex: 1;
  min-width: 280px;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #444;
}

/* FEATURES */
.features {
  padding: 60px 20px;
  background: #f9f9f9;
  text-align: center;
}

.features h2 {
  margin-bottom: 40px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 25px;
  max-width: 1000px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  border-radius: 12px;
  padding: 25px 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 2rem;
  margin-bottom: 15px;
  display: inline-block;
}

.feature-card h3 {
  margin-bottom: 10px;
  color: #7b2ff7;
}

.feature-card p {
  color: #555;
  font-size: 0.95rem;
  line-height: 1.5;
}

/* EVENTS */
.events {
  padding: 60px 20px;
  background: #fafafa;
  text-align: center;
}
.event-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

/* SCHEDULE */
.schedule {
  padding: 60px 20px;
  text-align: center;
  background: #fff;
}

.schedule h2 {
  margin-bottom: 40px;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
}

.timeline::before {
  content: "";
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #7b2ff7;
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 30px;
  position: relative;
  padding-left: 60px;
}

.timeline-item::before {
  content: "";
  position: absolute;
  left: 11px;
  top: 5px;
  width: 18px;
  height: 18px;
  background: #fff;
  border: 3px solid #7b2ff7;
  border-radius: 50%;
}

.time {
  min-width: 80px;
  font-weight: bold;
  color: #7b2ff7;
  font-size: 1.1rem;
}

.content {
  background: #f9f9f9;
  padding: 15px 20px;
  border-radius: 10px;
  flex: 1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.content h3 {
  margin-bottom: 8px;
  font-size: 1.1rem;
  color: #333;
}

.content p {
  color: #555;
  font-size: 0.95rem;
}

/* CONTACT */
.contact {
  padding: 60px 20px;
  background: #f9f9f9;
  text-align: center;
}

.contact h2 {
  margin-bottom: 40px;
}

.contact-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto;
  text-align: left;
}

.contact-info {
  flex: 1;
  min-width: 250px;
  font-size: 1rem;
  line-height: 1.8;
}

.contact-info .icon {
  margin-right: 8px;
  font-size: 1.2rem;
  color: #7b2ff7;
}

.contact-form {
  flex: 1;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-form input,
.contact-form textarea {
  padding: 12px 15px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 0.95rem;
  width: 100%;
}

.contact-form input:focus,
.contact-form textarea:focus {
  border-color: #7b2ff7;
  outline: none;
  box-shadow: 0 0 6px rgba(123, 47, 247, 0.3);
}

.contact-form button {
  background: linear-gradient(135deg, #7b2ff7, #f107a3);
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s ease;
}

.contact-form button:hover {
  background: linear-gradient(135deg, #5e21c6, #c10685);
  transform: translateY(-2px);
}

/* FOOTER */
.footer {
  text-align: center;
  padding: 20px;
  background: #f1f1f1;
  margin-top: 40px;
}

/* MODAL */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3000;
}
.modal {
  background: white;
  padding: 30px;
  border-radius: 10px;
  width: 300px;
  text-align: center;
}
.close-btn {
  margin-top: 15px;
  background: #ddd;
  padding: 8px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
.close-btn:hover {
  background: #bbb;
}

/* EVENT DETAIL MODAL */
.detail-modal {
  width: 500px;
  max-width: 90%;
}
.detail-modal img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 15px;
}
.detail-modal h2 {
  margin-bottom: 10px;
}
.detail-modal .desc {
  margin: 15px 0;
  color: #555;
}
</style>
