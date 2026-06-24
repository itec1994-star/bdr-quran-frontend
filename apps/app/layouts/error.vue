<template>
  <div class="min-h-screen font-sans overflow-x-hidden" dir="rtl">
    <misc-background />

    <div class="max-w-[786px] mx-auto">
      <!-- get error code -->
      <div v-if="error.statusCode === 404">
        <div
          class="flex flex-col items-center justify-center h-screen text-slate-700"
        >
          <div class="text-7xl font-extrabold mb-4">404</div>
          <div class="text-2xl font-bold text-center mb-12">
            الصفحة غير موجودة
          </div>

          <nuxt-link
            to="/"
            class="flex items-center bg-primary shadow-md text-white px-4 py-2 rounded-lg"
          >
            العودة للصفحة الرئيسية
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["error"],
};
</script>
