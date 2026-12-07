<template>
  <div class="admin-container">
    <!-- Sidebar -->
    <aside class="sidebar">
      <h2 class="logo">Eventify</h2>
      <nav class="menu">
        <a href="#" class="active">📅 Event</a>
        <a href="#">👥 Users</a>
        <a href="#">⚙️ Settings</a>
      </nav>
    </aside>

    <!-- Main Panel -->
    <div class="main-panel">
      <!-- Topbar -->
      <header class="topbar">
        <h1>Admin Dashboard</h1>
        <button class="logout-btn" @click="handleLogout">Logout</button>
      </header>

      <!-- Content -->
      <main class="content">
        <!-- Card Grid -->
        <div class="card-grid">
          <div class="card purple">
            <h3>Total Event</h3>
            <p>120</p>
          </div>
          <div class="card pink">
            <h3>Event Aktif</h3>
            <p>45</p>
          </div>
          <div class="card violet">
            <h3>Event Selesai</h3>
            <p>75</p>
          </div>
          <div class="card orange">
            <h3>Total User</h3>
            <p>350</p>
          </div>
        </div>

        <!-- Grafik & Activity -->
        <div class="grid-2col">
          <div class="chart-box">
            <h2>Statistik Event per Bulan</h2>
            <!-- sementara dummy grafik pakai img -->
            <img
              src="https://quickchart.io/chart?c={type:'line',data:{labels:['Jan','Feb','Mar','Apr','May','Jun'],datasets:[{label:'Event',data:[6,8,10,9,11,12]}]}}"
              alt="Line Chart"
            />
          </div>
          <div class="activity-box">
            <h2>Recent Activity</h2>
            <ul>
              <li>Admin menambahkan Music Fest</li>
              <li>Admin menghapus Old Event</li>
              <li>Admin mengedit Wisdom Night</li>
            </ul>
          </div>
        </div>

        <!-- Event List -->
        <h2>Daftar Event</h2>
        <div class="event-list">
          <div class="event-item" v-for="event in dummyEvents" :key="event.id">
            <div>
              <h3>{{ event.title }}</h3>
              <p>{{ event.date }} | {{ event.location }}</p>
            </div>
            <div class="actions">
              <button class="edit-btn">Edit</button>
              <button class="delete-btn">Hapus</button>
            </div>
          </div>
        </div>
      </main>

      <!-- Footer -->
      <footer class="footer">
        <p>&copy; 2025 Eventify. Admin Panel</p>
      </footer>
    </div>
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
          date: "15 Sep 2025",
          location: "Jakarta Convention Center",
        },
        {
          id: 2,
          title: "Music Fest",
          date: "5 Okt 2025",
          location: "Stadion GBK, Jakarta",
        },
        {
          id: 3,
          title: "Wisdom Night: Mengga...",
          date: "30 Agu 2025",
          location: "Masjid Raya Depok",
        },
      ],
    };
  },
  methods: {
    handleLogout() {
      alert("Logout berhasil!");
    },
  },
};
</script>

<style scoped>
.admin-container {
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
  background: #f9fafc;
}

/* Sidebar */
.sidebar {
  width: 220px;
  background: #ff7043;
  color: white;
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.logo {
  margin: 0 0 20px;
}
.menu a {
  display: block;
  padding: 10px;
  margin: 5px 0;
  color: white;
  text-decoration: none;
  border-radius: 5px;
}
.menu a:hover,
.menu a.active {
  background: #ff5722;
}

/* Main panel */
.main-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Topbar */
.topbar {
  background: #fff;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
}
.topbar h1 {
  margin: 0;
}
.logout-btn {
  background: #ff7043;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  color: white;
  cursor: pointer;
  font-weight: bold;
}
.logout-btn:hover {
  background: #e85c2f;
}

/* Content */
.content {
  padding: 20px;
}

/* Card Grid */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}
.card {
  padding: 20px;
  border-radius: 12px;
  color: white;
  text-align: center;
}
.card h3 {
  margin: 0;
  font-size: 1rem;
}
.card p {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 5px 0 0;
}
.card.purple {
  background: linear-gradient(135deg, #667eea, #764ba2);
}
.card.pink {
  background: linear-gradient(135deg, #ff4081, #ff80ab);
}
.card.violet {
  background: linear-gradient(135deg, #8e24aa, #ce93d8);
}
.card.orange {
  background: linear-gradient(135deg, #f7971e, #ff5722);
}

/* Grafik & Activity */
.grid-2col {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}
.chart-box,
.activity-box {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}
.activity-box ul {
  padding-left: 20px;
  margin: 0;
}
.activity-box li {
  margin-bottom: 8px;
}

/* Event List */
.event-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.event-item {
  background: #fff;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.event-item h3 {
  margin: 0;
}
.event-item p {
  margin: 5px 0 0;
  color: #666;
  font-size: 0.9rem;
}
.actions button {
  margin-left: 10px;
  padding: 6px 12px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
.edit-btn {
  background: #4caf50;
  color: white;
}
.edit-btn:hover {
  background: #43a047;
}
.delete-btn {
  background: #f44336;
  color: white;
}
.delete-btn:hover {
  background: #e53935;
}

/* Footer */
.footer {
  text-align: center;
  padding: 10px;
  background: #fafafa;
  border-top: 1px solid #ddd;
  margin-top: auto;
}
</style>
