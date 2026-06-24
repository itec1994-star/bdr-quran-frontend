<template>
  <button class="mb-4 ml-4 flex items-center" @click="$emit('click', $event)">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-6 w-6 text-success"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  </button>
</template>