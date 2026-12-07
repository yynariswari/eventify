<template>
  <div class="page-container">
    <!-- Header -->
    <header class="page-header">
      <h1>🎉 Customer Dashboard</h1>
      <p>Lihat dan daftar event favoritmu di sini.</p>
    </header>

    <!-- Content -->
    <main class="page-content">
      <!-- Event Grid -->
      <h2>Event Tersedia</h2>
      <div class="event-grid">
        <div class="event-card" v-for="event in dummyEvents" :key="event.id">
          <img class="event-image" :src="event.image" alt="Event banner" />
          <div class="event-info">
            <h3>{{ event.title }}</h3>
            <p>{{ event.date }} | {{ event.location }}</p>
          </div>
          <button class="register-btn">Daftar</button>
        </div>
      </div>

      <!-- Recent Registrations -->
      <section class="recent-section">
        <h2>Event yang Kamu Daftar</h2>
        <ul>
          <li v-for="(reg, index) in recentRegistrations" :key="index">
            📅 {{ reg.title }} - {{ reg.date }}
          </li>
        </ul>
      </section>
    </main>

    <!-- Footer -->
    <footer class="page-footer">
      <p>&copy; 2025 Event Planner. Customer Panel</p>
    </footer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      dummyEvents: [
        {
          id: 1,
          title: "Tech Conference 2025",
          date: "21 Aug 2025",
          location: "Jakarta",
          image: "https://picsum.photos/400/250",
        },
        {
          id: 2,
          title: "Music Festival",
          date: "25 Aug 2025",
          location: "Depok",
          image: "https://picsum.photos/400/250",
        },
        {
          id: 3,
          title: "Startup Pitch Day",
          date: "30 Aug 2025",
          location: "Bogor",
          image: "https://picsum.photos/400/250",
        },
      ],
      recentRegistrations: [
        { title: "UI/UX Workshop", date: "10 Aug 2025" },
        { title: "Music Festival", date: "25 Aug 2025" },
      ],
    };
  },
};
</script>

<style scoped>
.page-container {
  font-family: "Segoe UI", Arial, sans-serif;
  padding: 0;
  margin: 0;
  background: #fafafa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header dengan gradient */
.page-header {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #ff4081, #9c27b0);
  color: white;
}
.page-header h1 {
  margin: 0;
  font-size: 2rem;
}
.page-header p {
  margin: 10px 0 0;
}

/* Content */
.page-content {
  flex: 1;
  padding: 30px;
}

/* Event Grid */
.event-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.event-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
}
.event-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}
.event-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
}
.event-info {
  padding: 15px;
}
.event-info h3 {
  margin: 0;
  font-size: 1.2rem;
}
.event-info p {
  margin: 5px 0 0;
  color: #666;
  font-size: 0.9rem;
}
.register-btn {
  margin: 15px;
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #ff4081;
  color: white;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.2s;
}
.register-btn:hover {
  background: #e73370;
}

/* Recent Registrations */
.recent-section {
  margin-top: 40px;
}
.recent-section h2 {
  margin-bottom: 15px;
}
.recent-section ul {
  list-style: none;
  padding: 0;
}
.recent-section li {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
  font-size: 0.95rem;
}

/* Footer */
.page-footer {
  text-align: center;
  padding: 15px;
  background: #f1f1f1;
  margin-top: auto;
}
</style>
