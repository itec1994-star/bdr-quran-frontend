<template>
  <div
    class="grid gap-4 lg:gap-8 py-8"
    :class="{
      'lg:grid-cols-3': seventhEnabled,
      'lg:grid-cols-2': !seventhEnabled,
    }"
  >
    <div class="bg-success shadow-lg rounded-lg p-4">
      <div class="flex items-center">
        <div class="flex flex-col flex-grow">
          <div class="text-3xl lg:text-5xl text-white font-bold">
            {{ newPages }}
          </div>

          <div class="text-success-light text-lg font-semibold">
            مجموع الجديد بمعدل

            {{ (newPages / studentsCount) | number("0.00") }} للفرد
          </div>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-12 h-12 text-white"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="{1.5}"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
      </div>
    </div>

    <div v-if="seventhEnabled" class="bg-primary shadow-lg rounded-lg p-4">
      <div class="flex items-center">
        <div class="flex flex-col flex-grow">
          <div class="text-3xl lg:text-5xl text-white font-bold">
            {{ seventhCornerPages }}
          </div>

          <div class="text-primary-light text-lg font-semibold">
            ركن السبعة بمعدل

            {{ (seventhCornerPages / studentsCount) | number("0.00") }} للفرد
          </div>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-12 h-12 text-white"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="{1.5}"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
          />
        </svg>
      </div>
    </div>

    <div class="bg-accent shadow-lg rounded-lg p-4">
      <div class="flex items-center">
        <div class="flex flex-col flex-grow">
          <div class="text-3xl lg:text-5xl text-white font-bold">
            {{ repeatPages }}
          </div>

          <div class="text-accent-light text-lg font-semibold">
            صفحة تكرار بمعدل

            {{ (repeatPages / studentsCount) | number("0.00") }} للفرد
          </div>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-12 h-12 text-white"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="{1.5}"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  props: {
    seventhEnabled: { type: Boolean, default: false },
  },

  computed: {
    ...mapGetters("session", [
      "newPages",
      "repeatPages",
      "seventhCornerPages",
      "studentsCount",
      "recordsCount",
    ]),
  },
};
</script>

<style></style>
