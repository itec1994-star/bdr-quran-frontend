<template>
  <tailwind-modal :value="value" @input="$emit('input', $event)">
    <h3 class="text-lg text-center font-bold text-gray-900 mb-4">
      إضافة تكرار
      {{ name ? "لسورة " + name : "" }}
    </h3>

    <validation-observer ref="form">
      <div v-if="!name" class="text-slate-500">اسم السورة</div>

      <lookup-surah :disabled="id > 0" v-model="name" />

      <!-- grid 2 columns -->
      <div class="grid grid-cols-2 gap-x-4">
        <div class="col-span-1">
          <div class="text-slate-500">التاريخ</div>
          <tailwind-input
            type="date"
            placeholder="ادخل التاريخ"
            v-model="last_repeat"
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
        @click="confirmDialog = true"
      >
        حفظ التغييرات
      </button>

      <button
        class="block-btn border-2 text-slate-500 font-bold"
        @click.prevent="$emit('input', false)"
      >
        الغاء
      </button>
    </validation-observer>

    <tailwind-confirm-modal
      v-model="confirmDialog"
      :loading="loading"
      @accepted="onAccepted"
      @declined="onDeclined"
    />
  </tailwind-modal>
</template>

<script>
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapRepeat } = createHelpers({
  getterType: "repeat/getField",
  mutationType: "repeat/updateField",
});

export default {
  components: { ValidationObserver, ValidationProvider },

  props: {
    value: { type: Boolean, default: false },
    studentId: { type: Number, default: null },
  },

  data: () => ({
    loading: false,

    confirmDialog: false,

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
    ...mapRepeat([
      "repeat.id",
      "repeat.name",
      "repeat.last_repeat",
      "repeat.mark",
      "repeat.repeats",
      "repeat.method",
      "repeat.notes",
      "repeat.status",
    ]),
  },

  methods: {
    async onAccepted() {
      this.status = "accepted";

      await this.submitForm();
    },

    async onDeclined() {
      this.status = "declined";

      await this.submitForm();
    },

    async submitForm() {
      if (!(await this.$refs.form.validate())) return;

      this.loading = true;

      await this.$store.dispatch("repeat/add", this.studentId);

      this.loading = false;

      this.$emit("input", false);
    },
  },
};
</script>

<style></style>
