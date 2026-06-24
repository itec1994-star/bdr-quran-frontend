<template>
  <tailwind-modal :value="value" @input="$emit('input', $event)">
    <h3 class="text-lg text-center font-bold text-gray-900 mb-4">
      إنتاج الحفظ
    </h3>

    <div class="text-slate-500">اسم السورة</div>
    <lookup-surah v-model="name" />

    <!-- grid 2 columns -->
    <div class="grid grid-cols-2 gap-x-4">
      <div class="col-span-1">
        <div class="text-slate-500">صفحات الجديد</div>

        <tailwind-input
          type="number"
          placeholder="صفحات الجديد"
          v-model.number="new_pages"
        />
      </div>

      <div class="col-span-1">
        <div class="text-slate-500">صفحات القديم</div>

        <tailwind-input
          type="number"
          placeholder="صفحات القديم"
          v-model.number="old_pages"
        />
      </div>

      <div class="col-span-2">
        <div class="text-slate-500">ملاحظات</div>
        <tailwind-input placeholder="ادخل الملاحظات" v-model="details" />
      </div>
    </div>

    <div class="text-slate-500">التاريخ</div>

    <tailwind-input type="date" placeholder="صفحات الربط" v-model="date" />

    <div class="flex gap-x-2 align-center">
      <tailwind-delete-btn @click="openDeleteModal" class="flex-grow" />

      <button
        class="font-semibold rounded-lg border-2 text-slate-500 px-4 py-2"
        @click="closeDialog()"
      >
        الغاء
      </button>

      <button
        class="font-semibold rounded-lg bg-primary text-white px-4 py-2"
        @click="confirmDialog = true"
      >
        حفظ
      </button>
    </div>

    <tailwind-confirm-modal
      v-model="confirmDialog"
      :loading="loading"
      @accepted="onAccepted"
      @declined="onDeclined"
    />

    <tailwind-delete-modal
      v-if="deleteModal"
      v-model="deleteModal"
      :loading="deleteLoading"
      @delete="deleteHifz"
    >
      انت على وشك حذف تسجيلة الحفظ.
    </tailwind-delete-modal>
  </tailwind-modal>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapHifz } = createHelpers({
  getterType: "hifz/getField",
  mutationType: "hifz/updateField",
});

// two way binding for vuex data
const { mapFields: mapLog } = createHelpers({
  getterType: "log/getField",
  mutationType: "log/updateField",
});

export default {
  props: {
    value: { type: Boolean, default: null },
    id: { type: Number, default: null },
    studentId: { type: Number, default: null },
  },

  data: () => ({
    loading: false,
    deleteModal: false,
    deleteLoading: false,

    confirmDialog: false,
  }),

  async fetch() {
    this.loading = true;
    this.$store.commit("hifz/RESET_HIFZ");

    if (this.id) {
      await this.$store.dispatch("hifz/get", this.id);
    } else {
      // add current surah name
      this.name = this.current?.surah;
    }

    this.student_id = this.studentId || this.$route.params.id;

    this.loading = false;
  },

  computed: {
    ...mapLog(["current"]),

    ...mapHifz([
      "hifz.student_id",
      "hifz.name",
      "hifz.new_pages",
      "hifz.old_pages",
      "hifz.details",
      "hifz.date",
      "hifz.status",
    ]),

    isDraft() {
      return this.status === "draft";
    },
  },

  methods: {
    closeDialog() {
      this.$emit("input", false);
    },

    openDeleteModal() {
      this.deleteModal = true;
    },

    async onAccepted() {
      this.status = "accepted";

      await this.addHifz();
    },

    async onDeclined() {
      this.status = "declined";

      await this.addHifz();
    },

    async addHifz() {
      this.loading = true;

      const submitFunction = !this.id
        ? this.createHifz
        : this.isDraft
        ? this.updateDraft
        : this.updateHifz;

      submitFunction()
        .then(() => {
          this.$store.dispatch("log/get", this.student_id);

          this.closeDialog();
        })
        .finally(() => {
          this.loading = false;
        });
    },

    async createHifz() {
      await this.$store.dispatch("hifz/create");
    },

    async updateHifz() {
      await this.$store.dispatch("hifz/update");
    },

    async updateDraft() {
      await this.$store.dispatch("hifz/updateDraft");
    },

    async deleteHifz() {
      this.deleteLoading = true;

      await this.$store.dispatch("hifz/delete", this.id);

      this.$store.dispatch("log/get", this.student_id);

      this.deleteLoading = false;
      this.closeDialog();
    },
  },
};
</script>

<style></style>
