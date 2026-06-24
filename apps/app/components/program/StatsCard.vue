<template>
  <div
    class="border border-dashed bg-blue-50 rounded flex items-center justify-center flex-col p-3"
  >
    <div class="font-bold text-2xl">
      <span class="text-primary">
        {{ props.number }}
      </span>

      <span class="text-slate-400 font-light"> /{{ props.from }} </span>
    </div>

    <div class="font-medium text-slate-600 text-sm">
      {{ props.label }}
    </div>
  </div>
</template>

<script></script>

<style></style>
