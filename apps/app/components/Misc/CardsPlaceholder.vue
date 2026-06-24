<template>
  <div>
    <misc-card-placeholder
      v-for="(item, index) in Array(5).keys()"
      :key="index * 2"
      class="mb-3"
    ></misc-card-placeholder>
  </div>
</template>