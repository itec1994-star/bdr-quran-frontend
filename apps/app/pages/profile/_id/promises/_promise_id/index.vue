<template>
  <div class="bg-slate-200 pb-6 pt-3">
    <div class="container">
      <div
        class="sticky py-3 bg-slate-200 z-50 -top-px flex items-center gap-x-2"
      >
        <div class="text-2xl text-slate-800 font-bold">تفاصيل الوعد</div>
      </div>

      <misc-card-placeholder v-if="loading" class="h-screen" />

      <div v-else class="bg-white rounded-lg shadow p-4">
        <label class="mb-1">محتوى الوعد</label>
        <textarea
          v-model="content"
          class="w-full p-2 border rounded-lg mb-4"
          rows="4"
          placeholder="أدخل محتوى الوعد هنا..."
        ></textarea>

        <label class="mb-1">تاريخ البدء</label>
        <input
          v-model="start_date"
          type="date"
          class="w-full p-2 border rounded-lg mb-4"
        />

        <div class="flex justify-end gap-x-2 mt-6">
          <button
            class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
            @click="$router.push(`/profile/${user.id}/promises`)"
          >
            الغاء
          </button>

          <button
            class="btn btn-primary"
            :class="{ loading: submitLoading }"
            :disabled="submitLoading"
            @click="submitForm"
          >
            حفظ التغييرات
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapPromise } = createHelpers({
  getterType: "promise/getField",
  mutationType: "promise/updateField",
});

export default {
  data: () => ({
    loading: false,
    submitLoading: false,
    editMode: false,
  }),

  async fetch() {
    this.id = this.$route.params.promise_id;
    this.loading = true;

    this.editMode = this.id !== "create";

    // Reset current promise state
    this.$store.commit("promise/RESET_CURRENT_PROMISE");

    if (this.editMode) {
      await this.$store.dispatch("promise/get", {
        studentId: this.user.id,
        promiseId: this.id,
      });
    }

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    ...mapPromise(["currentPromise.content", "currentPromise.start_date"]),
  },

  methods: {
    async submitFunction() {
      const data = {
        content: this.content,
        start_date: this.start_date,
      };

      if (this.editMode) {
        return this.$store.dispatch("promise/update", {
          studentId: this.user.id,
          promiseId: this.id,
          data,
        });
      } else {
        return this.$store.dispatch("promise/create", {
          studentId: this.user.id,
          data,
        });
      }
    },

    async submitForm() {
      this.submitLoading = true;
      try {
        await this.submitFunction();
        this.$router.push(`/profile/${this.user.id}/promises`);
      } catch (error) {
        console.error(error);
      }
      this.submitLoading = false;
    },
  },
};
</script>

<style></style>
