<template>
  <div class="min-h-screen mx-6 py-8">
    <div class="text-center text-brown text-2xl font-bold mb-6">أوائل صلة</div>

    <template v-for="(student, index) in students">
      <div
        :key="student.id"
        class="flex items-center gap-x-4 border border-dashed rounded-xl shadow-lg py-4 px-6"
        :class="{
          'bg-gold text-white': index === 0,
          'bg-slate-600': index === 1,
          'bg-bronze': index === 2,
        }"
      >
        <div
          class="text-lg font-bold"
          :class="index < 3 ? 'text-white' : 'text-[#B9A7B7]'"
        >
          {{ index + 1 }} -
        </div>
        <div
          class="flex-grow text-lg font-medium"
          :class="index < 3 ? 'text-white' : 'text-[#6A638B]'"
        >
          {{ student.name }}
        </div>

        <span
          class="text-2xl font-extrabold"
          :class="index < 3 ? 'text-white' : 'text-brown'"
        >
          {{ (student.sila_programs_avg_points || 0) | number("0,0") }}
        </span>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  data: () => ({
    loading: false,

    students: [],
  }),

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
