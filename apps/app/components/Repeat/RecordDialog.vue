<template>
  <tailwind-modal :value="value" @input="$emit('input', $event)">
    <h3 class="text-lg text-center font-bold text-gray-900 mb-4">
      إضافة تكرار
      {{ name ? "لسورة " + name : "" }}
    </h3>

    <validation-observer ref="form">
      <lookup-surah disabled v-model="name" />

      <!-- grid 2 columns -->
      <div class="grid grid-cols-2 gap-x-4">
        <div class="col-span-1">
          <div class="text-slate-500">التاريخ</div>

          <tailwind-input
            type="date"
            placeholder="ادخل التاريخ"
            v-model="date"
          />
        </div>

        <div class="col-span-1">
          <div class="text-slate-500 required">العلامة من 10</div>
          <validation-provider
            v-slot="{ errors }"
            name="العلامة"
            rules="required"
          >
            <tailwind-input
              v-model="mark"
              :errors="errors"
              type="number"
              placeholder="من 10"
            />
          </validation-provider>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-4">
        <div class="col-span-1">
          <div class="text-slate-500">مرات التكرار</div>

          <tailwind-input v-model="repeats" />
        </div>

        <div class="col-span-1">
          <div class="text-slate-500 required">طريقة التسميع</div>

          <validation-provider
            v-slot="{ errors }"
            name="طريقة التسميع"
            rules="required"
          >
            <tailwind-select
              v-model="method"
              :options="methods"
              label="label"
              :reduce="(item) => item.value"
              :searchable="false"
              :errors="errors"
            />
          </validation-provider>
        </div>
      </div>

      <div class="text-slate-500">ملاحظات</div>
      <tailwind-input v-model="notes" placeholder="اونلاين - تحتاج سبر ..." />

      <button
        type="submit"
        class="block-btn btn-primary text-white font-bold shadow-lg mb-3"
        :disabled="loading"
        @click="submitForm()"
      >
        <span v-if="loading" class="loading loading-spinner"></span>

        <template v-else> حفظ التغييرات </template>
      </button>

      <button
        class="block-btn border-2 text-slate-500 font-bold"
        @click.prevent="$emit('input', false)"
      >
        الغاء
      </button>
    </validation-observer>
  </tailwind-modal>
</template>

<script>
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapRepeatRecord } = createHelpers({
  getterType: "repeat-record/getField",
  mutationType: "repeat-record/updateField",
});

export default {
  components: { ValidationObserver, ValidationProvider },

  props: {
    value: { type: Boolean, default: false },
  },

  data: () => ({
    loading: false,

    methods: [
      { label: "تسميع", value: "l" },
      { label: "اونلاين", value: "o" },
      { label: "في الصلاة", value: "p" },
      { label: "مدارسة", value: "m" },
      { label: "مراجعة فردية", value: "s" },
      { label: "تسميع للأهل", value: "h" },
    ],
  }),

  computed: {
    ...mapRepeatRecord([
      "repeatRecord.name",
      "repeatRecord.date",
      "repeatRecord.mark",
      "repeatRecord.repeats",
      "repeatRecord.method",
      "repeatRecord.notes",
    ]),
  },

  methods: {
    async submitForm() {
      if (!(await this.$refs.form.validate())) return;

      this.loading = true;

      await this.$store.dispatch("repeat-record/update");

      this.loading = false;

      this.$emit("input", false);
    },
  },
};
</script>

<style></style>
