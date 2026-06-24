<template>
  <div>
    <button class="circle w-20 h-20 flex items-center justify-center" @click="$emit('click')">
      <img class="w-12 h-12" :src="require(`~/assets/images/${type}.png`)" />
    </button>
    <div class="text-white text-lg text-center my-4">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    type: { type: String, required: true },
  },
};
</script>

<style>
.circle {
  background: white;
  border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
  box-shadow: 0 0 0 5px #38016d, 0 0 0 6px white;
  overflow: hidden;
  animation: morph 3s linear infinite;
}

.circle img {
  width: 100%;
}

@keyframes morph {
  0%,
  100% {
    border-radius: 40% 60% 70% 30% / 40% 40% 60% 50%;
  }
  34% {
    border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%;
  }
  67% {
    border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%;
  }
}
</style>
