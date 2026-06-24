<template>
  <v-avatar v-if="imageUrl" v-bind="$props" v-on="$listeners">
    <v-img :src="imageUrl" />
  </v-avatar>

  <c-symbol v-else v-bind="$props" class="lighten-5" v-on="$listeners">
    {{ icon }}
  </c-symbol>
</template>

<script>
import { VAvatar } from 'vuetify/lib'
import CSymbol from './CSymbol.vue'

export default {
  components: { CSymbol },
  extends: VAvatar,

  props: {
    imageUrl: { type: String, default: '' },
    icon: { type: String, default: '' },
    rounded: { type: Boolean, default: true },
    size: { type: [Number, String], default: 45 },
  },
}
</script>
