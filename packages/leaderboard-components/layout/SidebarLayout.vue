<template>
  <v-container>
    <v-row>
      <v-col v-if="$vuetify.breakpoint.lgAndUp" cols="12" lg="4">
        <slot name="sidebar"></slot>
      </v-col>

      <v-col cols="12" :lg="$slots.sidebar ? '8' : '12'">
        <slot name="content"></slot>
      </v-col>
    </v-row>

    <v-navigation-drawer
      v-if="$vuetify.breakpoint.mdAndDown"
      v-model="filtersMenu"
      width="300"
      fixed
      floating
    >
      <slot name="sidebar"></slot>
    </v-navigation-drawer>

    <portal to="subheader-actions">
      <c-btn-icon
        v-if="$vuetify.breakpoint.mdAndDown"
        @click="filtersMenu = true"
      >
        <v-icon>{{ menuIcon }}</v-icon>
      </c-btn-icon>
    </portal>
  </v-container>
</template>

<script>
export default {
  props: {
    menuIcon: { type: String, default: 'mdi-cog-outline' },
  },

  data: () => ({
    filtersMenu: false,
  }),
}
</script>

<style></style>
