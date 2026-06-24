<template>
  <div class="min-h-screen font-sans overflow-x-hidden" dir="rtl">
    <misc-background />

    <div class="flex flex-col items-center text-slate-800 my-10">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-48 w-48 mb-12 text-error"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>

      <h1 class="text-4xl text-center font-bold">الموقع قيد الصيانة</h1>
    </div>
  </div>
</template>

<script>
export default {
  layout: "empty",
};
</script>

<style></style>
