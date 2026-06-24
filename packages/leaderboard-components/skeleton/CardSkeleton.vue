<template>
  <v-row>
    <v-col v-for="index of [1, 2, 3]" :key="index" cols="12" md="6" xl="4">
      <v-skeleton-loader type="article"></v-skeleton-loader>
    </v-col>
  </v-row>
</template>
