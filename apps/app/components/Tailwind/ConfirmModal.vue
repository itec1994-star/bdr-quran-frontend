<template>
  <tailwind-modal
    :value="value"
    modal-classes="h-full"
    @input="$emit('input', $event)"
  >
    <div class="flex items-center flex-col h-full">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="w-24 h-24 text-warning my-8"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
        />
      </svg>

      <div class="text-center text-xl flex-grow">
        جودة التسميع من معايير قبول التسميع المطلوب منك. هل سمع الطالب
        <strong>ببطئ وبالتجويد</strong> بما يتناسب مع قدراته؟
      </div>

      <transition name="fade">
        <div v-if="!loading" class="grid grid-cols-1 gap-y-2 w-full">
          <button
            class="font-semibold rounded-lg bg-slate-200 text-slate-500 py-2"
            @click="$emit('input', false)"
          >
            الرجوع
          </button>

          <button
            class="font-semibold rounded-lg bg-warning-light text-warning py-2"
            @click="$emit('declined')"
          >
            غير مقبولة
          </button>

          <button
            class="font-semibold rounded-lg text-white bg-primary py-2"
            @click="$emit('accepted')"
          >
            مقبولة
          </button>
        </div>

        <spinner-loader v-else />
      </transition>
    </div>
  </tailwind-modal>
</template>

<script>
export default {
  props: {
    value: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
  },
};
</script>

<style></style>
