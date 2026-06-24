<template>
  <c-chip :color="$groupColor(group, groupsList)" light small>
    {{ $groupName(group, groupsList) }}
  </c-chip>
</template>

<script>
export default {
  props: {
    group: { type: String, default: '' }
  },

  computed: {
    groupsList() {
      return this.$store.getters['group/groupsList']
    }
  }
}
</script>

<style>
</style>