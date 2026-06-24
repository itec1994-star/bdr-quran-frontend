<template>
  <v-dialog v-model="active" max-width="400" transition="scroll-y-transition">
    <v-card :loading="loading" :disabled="loading">
      <template slot="progress">
        <v-progress-linear color="error" indeterminate></v-progress-linear>
      </template>
      <v-card-text
        class="pt-10 px-5 d-flex flex-column align-center text-center"
      >
        <transition name="fab-transition">
          <v-icon v-if="value" color="warning" class="display-4 mb-3"
            >mdi-alert-circle-outline</v-icon
          >
        </transition>
        <div class="text-h3 mb-1">تأكيد الحذف</div>
        <div class="text-h6 font-weight-reguler gray-500--text">
          هل انت متأكد أنك تريد حذف {{ item }} <br />
        </div>
      </v-card-text>
      <v-card-actions class="justify-center pb-10 px-5">
        <c-btn class="px-4" @click="active = false">الغاء</c-btn>
        <c-btn class="px-4" color="error" @click="$emit('delete')"> حذف </c-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    value: { type: Boolean, default: false },
    loading: Boolean,
    item: { type: String, default: 'item' },
  },

  computed: {
    active: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      },
    },
  },
}
</script>

<style>
</style>