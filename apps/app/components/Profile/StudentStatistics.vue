<template>
  <div>
    <!-- Summary Statistics -->
    <div class="grid grid-cols-2 gap-4 mb-4">
      <div class="bg-primary-light rounded-lg p-4 text-center">
        <div class="text-3xl font-extrabold text-primary mb-1">
          {{ xp || 0 }}
        </div>
        <div class="text-slate-600 font-medium">نقاط الخبرة (XP)</div>
      </div>

      <div class="bg-warning-light rounded-lg p-4 text-center">
        <div class="text-3xl font-extrabold text-warning mb-1">
          {{ coins || 0 }}
        </div>
        <div class="text-slate-600 font-medium">الرصيد</div>
      </div>
    </div>

    <!-- Quran Pages Statistics -->
    <div class="grid grid-cols-3 gap-3">
      <div class="bg-info-light rounded-lg p-3 text-center">
        <div class="text-2xl font-bold text-info mb-1">
          {{ totalRepeatedPages || 0 }}
        </div>
        <div class="text-slate-600 text-sm font-medium">
          مجموع الصفحات المكررة
        </div>
      </div>

      <div class="bg-warning-light rounded-lg p-3 text-center">
        <div class="text-2xl font-bold text-warning mb-1">
          {{ oldQuranPagesCount || 0 }}
        </div>
        <div class="text-slate-600 text-sm font-medium">
          صفحات القديم
        </div>
      </div>

      <div class="bg-success-light rounded-lg p-3 text-center">
        <div class="text-2xl font-bold text-success mb-1">
          {{ newQuranPagesCount || 0 }}
        </div>
        <div class="text-slate-600 text-sm font-medium">
          صفحات الجديد
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StudentStatistics',

  props: {
    xp: {
      type: Number,
      default: 0,
    },
    coins: {
      type: Number,
      default: 0,
    },

    totalRepeatedPages: {
      type: Number,
      default: 0,
    },
    oldQuranPagesCount: {
      type: Number,
      default: 0,
    },
    newQuranPagesCount: {
      type: Number,
      default: 0,
    },
  },
};
</script>

<style lang="scss" scoped>
.bg-primary-light {
  background-color: rgba(0, 158, 247, 0.1);
}

.bg-warning-light {
  background-color: rgba(255, 152, 0, 0.1);
}

.bg-info-light {
  background-color: rgba(114, 57, 234, 0.1);
}
</style>

