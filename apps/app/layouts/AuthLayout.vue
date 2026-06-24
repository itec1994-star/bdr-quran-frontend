<template>
  <div
    class="min-h-screen font-sans max-w-[786px] mx-auto overflow-x-hidden"
    dir="rtl"
  >
    <misc-background />

    <tailwind-toast />

    <Nuxt class="flex justify-center flex-col min-h-screen" />

    <portal-target name="modal"></portal-target>
  </div>
</template>

<script>
export default {};
</script>

<style></style>
