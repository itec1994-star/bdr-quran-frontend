<template>
  <v-list-item nuxt :to="link" class="rounded-lg mb-3">
    <c-symbol :color="color" class="me-3">
      {{ icon }}
    </c-symbol>

    <v-list-item-content>
      <v-list-item-title class="text-h6 font-weight-medium">
        {{ name }}
      </v-list-item-title>

      <v-list-item-subtitle class="gray-500--text">
        {{ description }}
      </v-list-item-subtitle>
    </v-list-item-content>
  </v-list-item>
</template>

<script>
import CSymbol from './CSymbol.vue'
export default {
  components: { CSymbol },
  props: {
    link: { type: String, required: true },
    color: { type: String, required: true },
    icon: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
  },
}
</script>

<style></style>
