<template>
  <button
    class="flex items-center justify-center flex-col transition-all relative"
    :class="{
      grayscale: !active,
      'opacity-50': !active,
    }"
    @click="$emit('click')"
  >
    <img
      class="rounded-full w-20 shadow-xl"
      :src="require(`~/assets/images/sila/${sila.id}.png`)"
    />
    <transition-group name="fade">
      <img
        v-if="active"
        key="0"
        class="w-8 absolute top-0 left-0"
        src="~/assets/images/sila/diamond.png"
      />

      <span
        v-if="active && sila.type === 'number'"
        key="1"
        class="text-white font-bold text-lg w-8 absolute top-0 left-0"
      >
        {{ active }}
      </span>
    </transition-group>

    <div class="text-lg text-slate-600 font-bold text-center leading-6 mt-2">
      {{ sila.name }}
    </div>
  </button>
</template>

<script>
export default {
  props: {
    sila: { type: Object, required: true },
    active: { type: [Number, Boolean], default: 0 },
  },
};
</script>

<style></style>
