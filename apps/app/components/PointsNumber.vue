<template>
  <div class="relative shadow-lg rounded-xl">
    <div
      class="absolute inset-0 transform rotate-6 rounded-xl bg-gradient-to-br from-[#C4A49B] to-[#8A8AAC] z-0"
    ></div>

    <div class="relative flex items-center z-10 bg-white rounded-xl px-3 py-1">
      <img class="w-8 ml-2" src="~/assets/images/coin.png" />
      <span class="text-2xl font-extrabold text-accent pt-1">
        <slot></slot>
      </span>
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style></style>
