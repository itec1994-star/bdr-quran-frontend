<template>
  <label
    class="label border border-dashed rounded mb-2 px-4 py-2"
    :class="{
      'bg-primary-light border-primary': sort === sortItems[0],
    }"
  >
    <span class="label-text">البرنامج</span>

    <input
      :value="sortItems[0]"
      type="radio"
      name="sort-by"
      class="radio radio-sm checked:bg-primary"
      :checked="sort === sortItems[0]"
      @input="sort = sortItems[0]"
    />
  </label>
</template>

<script>
export default {
  props: {
    name: { type: String, default: "" },
    value: { type: [Boolean, Number, String, Object], default: true },
  },
};
</script>

<style></style>
