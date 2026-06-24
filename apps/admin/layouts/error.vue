<template>
  <v-app dark>
    <div class="flex-center flex-column text-center">
      <h1
        v-if="error.statusCode === 404"
        class="display-5 font-weight-black my-6"
      >
        404

        <div class="text-h1">الصفحة غير موجودة</div>
      </h1>
      <h1 v-else>
        {{ otherError }}
      </h1>
      <v-btn color="primary" nuxt to="/"> العودة للصفحة الرئيسية </v-btn>
    </div>
  </v-app>
</template>

<script>
export default {
  name: 'EmptyLayout',
  props: {
    error: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      pageNotFound: '404 Not Found',
      otherError: 'An error occurred'
    }
  },
  head() {
    const title =
      this.error.statusCode === 404 ? this.pageNotFound : this.otherError
    return {
      title
    }
  }
}
</script>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
