<template>
  <div class="bg-white rounded-xl shadow-lg p-6 mb-32">
    <div class="text-xl font-bold text-slate-800 mb-4">
      سجل التكرار حسب السورة
    </div>

    <div
      v-if="!records || records.length === 0"
      class="text-center text-slate-500 py-8"
    >
      لا توجد سجلات تكرار حتى الآن
    </div>

    <div v-else>
      <div
        v-for="(record, index) in records"
        :key="index"
        class="border border-dashed border-primary rounded-xl mb-3 p-4 bg-slate-50"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="font-bold text-lg text-slate-800">
            {{ record.surah }}
          </div>
          <div class="text-2xl font-extrabold text-primary">
            {{ record.repeats }}
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <div class="text-center">
            <div class="text-sm text-slate-500 mb-1">عدد الصفحات</div>
            <div class="font-bold text-slate-700">
              {{ record.pages_count }}
            </div>
          </div>

          <div class="text-center">
            <div class="text-sm text-slate-500 mb-1">
              الصفحات المكررة
            </div>
            <div class="font-bold text-slate-700">
              {{ record.repeated_pages_count }}
            </div>
          </div>

          <div class="text-center">
            <div class="text-sm text-slate-500 mb-1">النقاط</div>
            <div class="font-bold text-primary">
              {{ record.points }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RepeatRecordsList',
  
  props: {
    records: {
      type: Array,
      default: () => [],
    },
  },
};
</script>

