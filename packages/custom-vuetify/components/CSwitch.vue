<template>
  <v-switch v-bind="$props" class="mt-0" v-on="$listeners">
    <template #label>
      <div class="subtitle-1">
        <slot name="label"></slot>
      </div>
    </template>
  </v-switch>
</template>

<script>
import { VSwitch } from 'vuetify/lib'
export default {
  extends: VSwitch,

  mixins: [
    {
      props: {
        ripple: { default: false },
        inset: { default: true },
      },
    },
  ],
}
</script>

<style></style>
