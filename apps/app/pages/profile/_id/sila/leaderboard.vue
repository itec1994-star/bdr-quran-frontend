<template>
  <div class="min-h-screen mx-6 py-8">
    <div class="text-center text-success text-2xl font-bold mb-6">
      أوائل صلة
    </div>

    <sila-program-student-list :groupId="this.user.group" />
  </div>
</template>

<script>
export default {
  data: () => ({}),

  async fetch() {
    this.loading = true;
    this.students = await this.$axios.$get(`/sila-programs`, {
      params: { group: this.user.group },
    });

    this.students.sort(
      (a, b) => b.sila_programs_avg_points - a.sila_programs_avg_points
    );

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },
  },
};
</script>
