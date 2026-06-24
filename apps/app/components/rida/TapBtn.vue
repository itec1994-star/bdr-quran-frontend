<template>
  <button
    class="flex items-center flex-col transition-all relative"
    :class="{
      grayscale: !active,
      'opacity-50': !active,
    }"
    @click="$emit('click')"
  >
    <img
      class="rounded-full w-20 h-20 object-contain shadow-xl"
      :src="`${$config.baseUrl}${rida.icon}`"
    />
    <transition-group name="fade">
      <span
        v-if="active && rida.type === 'number'"
        key="1"
        class="text-white font-bold text-lg w-8 absolute top-0 left-0"
      >
        {{ active }}
      </span>
    </transition-group>
    <div class="text-slate-600 font-medium text-center leading-6 mt-2">
      {{ rida.title }}
    </div>
  </button>
</template>

<script>
export default {
  props: {
    rida: { type: Object, required: true },
    active: { type: [Number, Boolean], default: 0 },
  },
};
</script>

<style></style>
