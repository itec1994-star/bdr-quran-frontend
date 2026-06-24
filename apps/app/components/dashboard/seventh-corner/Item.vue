<template>
  <div class="relative bg-slate-50 rounded-lg py-2 px-8 mb-1">
    <div class="flex text-slate-600 items-center gap-x-4">
      <div
        class="h-8 w-8 flex items-center justify-center rounded bg-black bg-opacity-5"
      >
        <div class="font-bold text-lg">
          {{ index }}
        </div>
      </div>

      <div class="flex-grow">
        <span class="font-semibold text-lg">
          {{ record.student.name }}
        </span>
      </div>

      <div class="flex items-center gap-x-2">
        <template v-if="record.total_pages">
          <strong>
            {{ record?.surah_name }}
          </strong>
          <span class="text-xl">
            * {{ record?.total_pages / record?.surah_pages }}
          </span>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    record: { type: Object, required: true },
    index: { type: Number, required: true },
  },

  computed: {
    hasRepeat() {
      return this.record.total_pages > 0;
    },
  },
};
</script>

<style></style>
