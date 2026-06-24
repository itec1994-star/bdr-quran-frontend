<template>
  <tailwind-modal :value="value" @input="$emit('input', $event)">
    <h3 class="text-lg text-center font-bold text-gray-900 mb-2">
      هل انت متأكد ؟
    </h3>

    <div class="text-lg text-center text-slate-600 mb-8">
      <slot>انت على وشك حذف العنصر.</slot>
    </div>

    <button
      class="block-btn text-white font-bold shadow-lg mb-3"
      :class="loading ? 'bg-gray-400' : 'bg-error'"
      :disabled="loading"
      @click="$emit('delete')"
    >
      حذف
    </button>

    <button
      class="block-btn border-2 text-slate-500 font-bold"
      @click="$emit('input', false)"
    >
      الغاء
    </button>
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
