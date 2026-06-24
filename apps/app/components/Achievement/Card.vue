<template>
  <button
    class="border-2 w-full border-dashed rounded-lg py-3 mb-4 px-3"
    :class="`border-${type}`"
    @click="onCardClick"
  >
    <div class="flex items-center w-full">
      <div
        class="text-3xl font-extrabold mr-2 text-right whitespace-nowrap"
        :class="`text-${type}`"
        v-if="items.length"
      >
        {{ items.length }}
        <small class="text-md">x</small>
      </div>

      <img
        :src="require(`~/assets/images/${type}.png`)"
        :alt="type"
        class="mx-4 w-10"
      />

      <div class="text-slate-700 text-lg text-right">
        {{ name }}
      </div>
    </div>

    <transition name="fade">
      <div v-if="expanded" class="flex items-center flex-wrap mt-4">
        <div v-for="(item, index) in items" :key="index">
          <div
            class="rounded bg-slate-200 text-sm px-3 py-1 mb-3 ml-3 whitespace-nowrap"
          >
            {{ item.pivot.date }}
          </div>
        </div>
      </div>
    </transition>
  </button>
</template>

<script>
export default {
  props: {
    name: { type: String, required: true },
    type: { type: String, required: true },
    items: { type: Array, default: [] },
  },

  data: () => ({
    expanded: false,
  }),

  methods: {
    onCardClick() {
      if (this.items.length) {
        this.expanded = !this.expanded;
      }

      this.$emit("click");
    },
  },
};
</script>

<style></style>
