<template>
  <abstract>
    <v-container fluid class="container d-flex px-0 h-100 overflow-hidden">
      <v-row class="justify-center">
        <v-col v-if="$vuetify.breakpoint.lgAndUp" lg="7" class="flex-center white">
          <v-img class="mw-500px" contain :src="require('~/assets/images/login.svg')"></v-img>
        </v-col>
        <v-col cols="12" lg="5">
          <div class="h-100vh overflow-y-auto flex-center gray-300">
            <div class="w-lg-500px px-8 mx-auto">
              <Nuxt />
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </abstract>
</template>

<script>
export default {
  name: 'AuthLayout',
}
</script>