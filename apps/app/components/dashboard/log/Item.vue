<template>
  <div class="flex items-center gap-x-2 py-3">
    <div
      class="text-slate-600 flex gap-x-2 whitespace-nowrap text-xs md:text-lg flex-grow"
    >
      <span
        :class="{
          'text-accent font-bold': actionText === 'ربط',
        }"
      >
        {{ actionText }}
      </span>

      <template v-if="log.student">
        {{ log.student.name }}
      </template>

      <div v-if="!isRepeat">
        <span v-if="log.new_pages" class="text-success">
          <strong>{{ log.new_pages }}</strong> جديد
        </span>

        <span v-if="log.old_pages && log.new_pages"> و </span>

        <span v-if="log.old_pages" class="text-primary">
          <strong>{{ log.old_pages }}</strong> قديم
        </span>
      </div>

      <div v-else-if="repeatText" class="text-accent">
        {{ repeatText }}
      </div>

      <span v-if="!actionText === 'ربط'"> من </span>

      سورة {{ log.name }}
    </div>

    <strong
      class="hidden md:block text-sm font-normal text-slate-500 whitespace-nowrap"
    >
      {{ $fromNow(log.updated_at) }}
    </strong>
  </div>
</template>

<script>
export default {
  props: {
    log: { type: Object, required: true },
  },

  computed: {
    isRepeat() {
      return !!this.log.repeat_id;
    },

    actionText() {
      if (this.isRepeat && this.log.total === 3) return "ربط";
      else if (this.isRepeat && this.log.total > 7) return "كرر";
      else return "سمع";
    },

    repeatText() {
      if (!this.isRepeat) return null;
      else if (this.log.total === 1) return "ما قبل المحاولة";
      else if (this.log.total === 2) return "محاولة ربط";
      else if (this.log.total === 3) return null;
      else if (this.log.total <= 7) return "ركن الـ 7";
      else null;
    },
  },
};
</script>

<style></style>
