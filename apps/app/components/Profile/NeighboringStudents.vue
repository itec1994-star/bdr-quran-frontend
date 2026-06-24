<template>
  <div>
    <!-- System Wide Neighboring Students -->
    <div
      v-if="previousSystemStudent || nextSystemStudent"
      class="mb-4"
    >
      <div class="text-sm font-bold text-slate-700 mb-2">
        الطلاب المجاورون في الترتيب العام
      </div>
      <div class="grid grid-cols-1 gap-2">
        <!-- Previous System Wide Ranked Student -->
        <student-rank-card
          v-if="previousSystemStudent"
          :student="previousSystemStudent.student"
          :rank="previousSystemStudent.system_wide_rank"
          :points-difference="previousSystemStudent.points_difference"
          type="ahead"
        />

        <!-- Next System Wide Ranked Student -->
        <student-rank-card
          v-if="nextSystemStudent"
          :student="nextSystemStudent.student"
          :rank="nextSystemStudent.system_wide_rank"
          :points-difference="nextSystemStudent.points_difference"
          type="behind"
        />
      </div>
    </div>

    <!-- Group Neighboring Students -->
    <div
      v-if="previousGroupStudent || nextGroupStudent"
      class="mb-4"
    >
      <div class="text-sm font-bold text-slate-700 mb-2">
        الطلاب المجاورون في ترتيب المجموعة
      </div>
      <div class="grid grid-cols-1 gap-2">
        <!-- Previous Group Ranked Student -->
        <student-rank-card
          v-if="previousGroupStudent"
          :student="previousGroupStudent.student"
          :rank="previousGroupStudent.group_rank"
          :points-difference="previousGroupStudent.points_difference"
          type="ahead"
        />

        <!-- Next Group Ranked Student -->
        <student-rank-card
          v-if="nextGroupStudent"
          :student="nextGroupStudent.student"
          :rank="nextGroupStudent.group_rank"
          :points-difference="nextGroupStudent.points_difference"
          type="behind"
        />
      </div>
    </div>
  </div>
</template>

<script>
import StudentRankCard from './StudentRankCard.vue';

export default {
  name: 'NeighboringStudents',

  components: {
    StudentRankCard,
  },

  props: {
    previousSystemStudent: {
      type: Object,
      default: null,
    },
    nextSystemStudent: {
      type: Object,
      default: null,
    },
    previousGroupStudent: {
      type: Object,
      default: null,
    },
    nextGroupStudent: {
      type: Object,
      default: null,
    },
  },
};
</script>

