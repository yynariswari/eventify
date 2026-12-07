<template>
  <div class="event-card">
    <!-- IMAGE -->
    <div class="event-image">
      <img :src="event.image || defaultImage" :alt="event.title" />
      <span class="event-date">
        {{ formatDate(event.date) }}
      </span>
    </div>

    <!-- CONTENT -->
    <div class="event-content">
      <h3>{{ event.title }}</h3>
      <p class="location">📍 {{ event.location }}</p>
      <p class="desc">
        {{ event.description }}
      </p>
      <button class="btn-register" @click="$emit('detail', event)">
        Lihat Detail
      </button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    event: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      defaultImage: "https://via.placeholder.com/400x200.png?text=Event+Image",
    };
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return "TBA";
      const date = new Date(dateStr);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    },
  },
};
</script>

<style scoped>
.event-card {
  width: 300px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
}
.event-card:hover {
  transform: translateY(-5px);
}

/* IMAGE */
.event-image {
  position: relative;
  width: 100%;
  height: 180px;
  overflow: hidden;
}
.event-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.event-date {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: #ff4081;
  color: #fff;
  padding: 5px 10px;
  font-size: 0.8rem;
  border-radius: 5px;
}

/* CONTENT */
.event-content {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.event-content h3 {
  margin: 0 0 8px;
  font-size: 1.2rem;
  color: #333;
}
.location {
  font-size: 0.9rem;
  color: #777;
  margin-bottom: 10px;
}
.desc {
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 15px;
  height: 40px;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* BUTTON */
.btn-register {
  background: #ff4081;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;
}
.btn-register:hover {
  background: #e73370;
}
</style>
