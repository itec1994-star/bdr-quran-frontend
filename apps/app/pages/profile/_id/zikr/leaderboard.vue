<template>
  <div class="min-h-screen mx-6 py-8">
    <div class="text-center text-brown text-2xl font-bold mb-6">
      أوائل الصلاة عالنبي
    </div>

    <template v-for="(student, index) in students">
      <div
        :key="student.id"
        class="sila-card"
        :class="{
          'sila-card__gold': index === 0,
          'sila-card__silver': index === 1,
          'sila-card__bronze': index === 2,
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
          {{ (student.salah_nabis_sum_quantity || 0) | number("0,0") }}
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
    this.students = await this.$axios.$get(`/salah-nabi`, {
      params: { group: this.user.group },
    });

    this.students.sort(
      (a, b) => b.salah_nabis_sum_quantity - a.salah_nabis_sum_quantity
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
