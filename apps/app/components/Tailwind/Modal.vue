<template>
  <transition name="fade">
    <div
      v-if="value"
      @click="$emit('input', false)"
      class="fixed z-50 inset-0 bg-gray-500 bg-opacity-75 transition-all"
    >
      <div class="flex items-end lg:items-center justify-center h-full p-4">
        <div
          class="lg:max-w-[500px] w-full bg-white rounded-lg px-6 py-5"
          @click.stop
          :class="modalClasses"
        >
          <slot></slot>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  props: {
    value: { type: Boolean, required: true },
    modalClasses: { type: String, default: "" },
  },
};
</script>

<style></style>
