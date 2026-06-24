<template>
  <ul class="steps w-full font-bold mb-6">
    <li
      v-for="(item, index) in tabs"
      :key="item"
      class="step"
      :class="{ 'step-primary': index <= activeTab }"
    >
      {{ item }}
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    tabs: { type: Array, default: () => [] },
    activeTab: { type: Number, default: 0 },
  },
};
</script>
