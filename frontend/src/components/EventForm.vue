<template>
  <form @submit.prevent="submitForm">
    <input v-model="title" placeholder="Title" required />
    <input v-model="description" placeholder="Description" required />
    <input type="date" v-model="date" required />
    <input v-model="location" placeholder="Location" required />
    <button type="submit">Create Event</button>
  </form>
</template>

<script>
export default {
  emits: ["submit"],
  data() {
    return { title: "", description: "", date: "", location: "" };
  },
  methods: {
    submitForm() {
      this.$emit("submit", {
        title: this.title,
        description: this.description,
        date: this.date,
        location: this.location,
      });
      this.title = "";
      this.description = "";
      this.date = "";
      this.location = "";
    },
  },
};
</script>
