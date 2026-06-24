<template>
  <v-menu
    ref="datePicker"
    v-model="dateMenu"
    transition="scale-transition"
    offset-y
    min-width="auto"
    :close-on-content-click="false"
    :return-value.sync="date"
  >
    <template #activator="{ on }">
      <c-text-field
        :error-messages="errors"
        :value="value"
        prepend-inner-icon="mdi-calendar"
        :hide-details="!errors"
        :dense="dense"
        :class="dense && 'sbutitle=2'"
        placeholder="اختر التاريخ"
        v-on="on"
        @click:clear="$emit('input', null)"
        @change="$emit('input', $event)"
      ></c-text-field>
    </template>
    <v-date-picker
      v-model="date"
      no-title
      :range="range"
    >
      <v-spacer />
      <c-btn @click="dateMenu = false"> الغاء </c-btn>
      <c-btn light color="primary" @click="update">
        موافق
      </c-btn>
    </v-date-picker>
  </v-menu>
</template>

<script>
export default {
  props: {
    value: { type: [String, Array], default: null },
    errors: { type: [Array], default: null },
    range: { type: Boolean, default: false },
    dense: { type: Boolean, default: false },
    clearable: { type: Boolean, default: true }
  },

  data: () => ({
    dateMenu: false,
    date: []
  }),

  watch: {
    value: {
      immediate: true,
      handler(val) {
        if (val) {
          this.date = this.value
        }
      }
    }
  },

  methods: {
    update() { 
      this.$refs.datePicker.save(this.date)
      this.$emit('input', this.date)
    }
  }
}
</script>
