<template>
  <div class="flex items-center mb-4">
    <input
      id="default-checkbox"
      type="checkbox"
      value=""
      class="w-5 h-5 text-blue-600 bg-gray-100 rounded border border-slate-300 outline-none ml-2"
    />
    <label
      for="default-checkbox"
      class="text-sm font-medium text-gray-900"
    >
      <slot></slot>
    </label>
  </div>
</template>

<script>
export default {};
</script>

<style></style>
