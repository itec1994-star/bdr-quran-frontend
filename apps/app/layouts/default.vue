<template>
  <div class="min-h-screen font-sans overflow-x-hidden" dir="rtl">
    <misc-background />

    <tailwind-toast />

    <div class="max-w-[786px] mx-auto">
      <Nuxt />
    </div>

    <profile-navigation-floating-btn />

    <portal-target name="modal"></portal-target>
  </div>
</template>

<script>
export default {};
</script>

<style lang="scss">
.page-enter-active,
.page-leave-active,
.layout-leave-active {
  transition: opacity 0.2s;
}

.page-enter,
.page-leave-active,
.layout-enter,
.layout-leave-active {
  opacity: 0;
}

.fade-enter-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.filter-switch {
  @apply flex items-center w-full border border-primary overflow-hidden mb-6 rounded-lg;
}
.filter-switch-btn {
  @apply w-1/3 text-center border border-primary font-medium transition-all py-1;
}

.filter-switch-btn:not(.active) {
  @apply text-primary bg-white;
}

.filter-switch-btn.active {
  @apply text-white bg-primary;
}

.block-btn {
  @apply w-full text-center py-3 font-bold rounded-lg;
}

.sila-card {
  @apply flex items-center gap-x-4 bg-brown-light border border-dashed rounded-xl shadow-lg py-4 px-6 mb-3;
}

.sila-card__gold {
  @apply bg-gold text-white;
}

.sila-card__silver {
  @apply bg-[#6A638B] text-white;
}

.sila-card__bronze {
  @apply bg-brown-300 text-white;
}
</style>
