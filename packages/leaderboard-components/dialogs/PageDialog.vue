<template>
  <v-dialog
    v-bind="$props"
    v-on="$listeners"
    @click:outside="closeDialog"
    @keydown.esc="closeDialog"
    :value="true"
    :fullscreen="$vuetify.breakpoint.mdAndDown"
    content-class="position-relative py-lg-5"
  >
    <c-btn
      small
      icon
      absolute
      plain
      top
      class="right-0 me-6 me-md-12 mt-2 mt-lg-7"
      style="z-index: 2"
      @click="closeDialog"
    >
      <v-icon color="gray-400">mdi-close</v-icon>
    </c-btn>

    <v-card v-if="!blank">
      <v-card-text class="pa-6 px-md-12">
        <slot name="default" />
      </v-card-text>
    </v-card>
    <template v-else>
      <slot name="default" />
    </template>
  </v-dialog>
</template>

<script>
import { VDialog } from 'vuetify/lib'

export default {
  extends: VDialog,

  props: {
    scrollable: { type: Boolean, default: true },
    width: { type: [String, Number], default: 500 },
    loading: { type: Boolean, default: false },
    blank: { type: Boolean, default: false },
  },

  methods: {
    closeDialog() {
      this.$router.go(-1)
    },
  },
}
</script>
