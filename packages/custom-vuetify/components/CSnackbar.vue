<template>
  <v-snackbar
    :value="value"
    @input="(value) => $emit('input', value)"
    v-bind="$props"
    :color="color"
  >
    <div class="font-weight-bold">
      <slot name="default" />
    </div>

    <template #action>
      <v-btn
        :color="color"
        v-bind="snackCloseAttrs"
        @click="$emit('input', false)"
      >
        <v-icon small>mdi-close</v-icon>
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script>
import { VSnackbar } from 'vuetify/lib'

export default {
  extends: VSnackbar,

  props: {
    value: { type: Boolean, default: false },
    text: { type: Boolean, default: true },
    top: { type: Boolean, default: true },
    right: { type: Boolean, default: true },
    elevation: { type: [String, Number], default: 8 },
    timeout: { type: [String, Number], default: 3000 },
    color: { type: String, default: '' },
  },

  data: () => ({
    snackCloseAttrs: {
      icon: true,
      plain: true,
      small: true,
    },
  }),
}
</script>

<style></style>
