<template>
  <v-menu bottom right nudge-bottom="40">
    <template #activator="{ on, attrs }">
      <c-btn-icon
        v-if="iconOnly"
        color="info"
        class="print-none"
        v-bind="attrs"
        v-on="on"
      >
        <v-icon> mdi-content-copy </v-icon>
      </c-btn-icon>
      <c-btn
        v-else
        small
        light
        color="info"
        class="print-none"
        v-bind="attrs"
        v-on="on"
      >
        <v-icon left> mdi-content-copy </v-icon>
        نسخ
      </c-btn>
    </template>
    <v-list dense min-width="125" class="mh-350px overflow-auto">
      <v-list-item
        v-for="header in datatable.headers.filter((item) => !!item.copyable)"
        :key="header.value"
        @click="copyToClipboard(header.value)"
      >
        <v-list-item-icon>
          <v-icon color="primary">mdi-circle-small</v-icon>
        </v-list-item-icon>
        <v-list-item-title>{{ header.text }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script>
import { get } from 'lodash'

export default {
  props: {
    datatable: { type: Object, default: () => {} },
    withName: { type: Boolean, default: false },
    iconOnly: { type: Boolean, default: false }
  },

  methods: {
    copyToClipboard(header) {
      const text = this.datatable.internalCurrentItems.map(
        (student) =>
          (this.withName ? `${get(student, 'name')}: ` : '') +
          get(student, header)
      )

      // copy text to clipboard
      navigator.clipboard.writeText(text.join('\n'))

      // show success message
      this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تم النسخ إلى الحافظة', {
        root: true
      })
    }
  }
}
</script>

<style></style>
