<template>
  <div
    class="rounded-lg p-3 border"
    :class="cardClasses"
  >
    <div class="flex items-center gap-x-3">
      <img
        class="rounded-lg w-12 h-12 object-cover shadow-sm"
        :src="`${$config.websiteUrl}${student.image}`"
        :alt="student.name"
      />
      <div class="flex-grow">
        <div class="font-bold text-slate-800 text-sm">
          {{ student.name }}
        </div>
        <div v-if="student.group" class="text-xs text-slate-500">
          {{ $groupName(student.group, groups) }}
        </div>
      </div>
      <div class="text-left">
        <div class="text-xs font-medium" :class="labelColorClass">
          {{ differenceLabel }}
        </div>
        <div class="text-lg font-bold" :class="valueColorClass">
          {{ pointsDifference }}
        </div>
        <div class="text-xs" :class="labelColorClass">
          {{ pointsText }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { pluralizePoints } from '~/utils/profile';

export default {
  name: 'StudentRankCard',

  props: {
    student: {
      type: Object,
      required: true,
    },
    rank: {
      type: Number,
      default: null,
    },
    pointsDifference: {
      type: Number,
      default: 0,
    },
    type: {
      type: String,
      required: true,
      validator: (value) => ['ahead', 'behind'].includes(value),
    },
  },

  computed: {
    groups() {
      return this.$store.state.group.groups;
    },

    cardClasses() {
      if (this.type === 'ahead') {
        return 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200';
      }
      return 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200';
    },

    labelColorClass() {
      return this.type === 'ahead' ? 'text-green-600' : 'text-blue-600';
    },

    valueColorClass() {
      return this.type === 'ahead' ? 'text-green-700' : 'text-blue-700';
    },

    differenceLabel() {
      return this.type === 'ahead' ? 'متقدم بـ' : 'متأخر بـ';
    },

    pointsText() {
      return pluralizePoints(this.pointsDifference);
    },
  },
};
</script>

