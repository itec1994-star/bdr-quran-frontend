<template>
  <c-chip :color="chipColor">
    {{ chipTextKey }}
  </c-chip>
</template>

<script>
export default {
  props: {
    isActive: { type: Boolean, required: true },
  },

  computed: {
    chipColor() {
      return this.isActive ? 'success' : 'error'
    },
    chipTextKey() {
      return this.isActive ? this.$i18n.t('active') : this.$i18n.t('inactive')
    },
  },
}
</script>

<style></style>
