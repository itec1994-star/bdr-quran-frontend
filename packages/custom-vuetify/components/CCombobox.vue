<template>
  <v-combobox v-bind="$props" v-on="$listeners">
    <template v-if="chips" #selection="{ item }">
      <c-chip
        small
        color="gray-500"
        rounded
        close
        @click:close="deleteChip(item)"
      >
        {{ itemText && item[itemText] ? item[itemText] : item }}
      </c-chip>
    </template>
  </v-combobox>
</template>

<script>
import { VCombobox } from 'vuetify/lib'
export default {
  extends: VCombobox,

  components: {
    VCombobox,
  },

  props: {
    filled: { type: Boolean, default: true },
    appendIcon: { type: String, default: '' },
    multiple: { type: Boolean, default: true },
    chips: { type: Boolean, default: true },
    autoSelectFirst: { type: Boolean, default: true },
  },

  methods: {
    deleteChip(item) {
      const newValue = this.value.filter((x) => x !== item)
      this.$emit('input', newValue)
      this.$emit('delete', item)
    },
  },
}
</script>
