<template>
  <v-autocomplete
    filled
    hide-details
    :items="surahs"
    :value="value"
    placeholder="اختر السورة"
    @change="$emit('input', $event)"
  ></v-autocomplete>
</template>

<script>
export default {
  props: {
    value: { type: String, default: '' }
  },

  computed: {
    surahs() {
      return this.$store.getters['surah/surahs']
    }
  }
}
</script>

<style>
</style>