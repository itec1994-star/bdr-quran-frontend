<template>
  <div>
    <c-btn v-bind="deleteProps" @click="dialog = true">
      <v-icon :left="!$vuetify.breakpoint.xs">mdi-trash-can-outline</v-icon>
      <template v-if="!$vuetify.breakpoint.xs">
        {{ $t('delete') }}
      </template>
    </c-btn>

    <delete-dialog
      v-model="dialog"
      :item="item"
      :loading="loading"
      @delete="$emit('delete')"
    ></delete-dialog>
  </div>
</template>

<script>
export default {
  props: {
    loading: { type: Boolean, default: false },
    item: { type: String, default: 'item' },
  },

  data: () => ({
    dialog: false,
  }),

  computed: {
    deleteProps() {
      return {
        color: 'error',
        light: true,
        tile: true,
        fab: this.$vuetify.breakpoint.xs,
      }
    },
  },
}
</script>

<style></style>
