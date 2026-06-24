<template>
  <li class="mb-10 mr-6">
    <div
      class="absolute w-5 h-5 rounded-full -right-[10px] border"
      :class="dotColor"
    />

    <swipe-out>
      <template>
        <div class="bg-white px-6 py-3 rounded-lg shadow-md">
          <div class="flex items-center justify-between mb-3">
            <time class="flex items-center font-medium leading-none mb-1">
              {{ record.date | dateFromNow }}

              <span class="rounded text-sm bg-gray-200 text-gray-600 px-4 mr-2">
                <div class="mt-1">
                  {{ record.date }}
                </div>
              </span>
            </time>

            <span
              v-if="record.mark"
              :class="markColor"
              class="text-lg font-bold mr-1"
            >
              {{ record.mark }}/10
            </span>
          </div>

          <div class="flex items-center text-sm mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1"
              stroke="currentColor"
              class="text-primary w-5 h-5 ml-2 mb-1"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>

            <div class="font-medium text-slate-600">
              المسمع:

              <span class="text-accent font-bold">
                {{ record.reciter_name || "غير معروف" }}
              </span>
            </div>
          </div>

          <div class="flex items-center text-sm mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1"
              stroke="currentColor"
              class="text-primary w-5 h-5 ml-2 mb-1"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>

            <div class="font-medium text-slate-600">
              <template v-if="record.method">
                {{ $getMethod(record.method).label }}
              </template>

              <template v-else> طريقة التسميع غير مسجلة </template>
            </div>
          </div>

          <div class="flex items-center text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1"
              stroke="currentColor"
              class="text-primary w-5 h-5 ml-2 mb-1"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
              />
            </svg>

            <div class="font-medium text-slate-600">
              <template v-if="record.notes">
                {{ record.notes }}
              </template>
              <template v-else> لا يوجد ملاحظات </template>
            </div>
          </div>

          <div v-if="isDraft && $canAddRecord()" class="flex gap-x-2 mt-2">
            <tailwind-decline-btn
              block
              :loading="loading.declined"
              @click="updateStatus('declined')"
            />

            <tailwind-accept-btn
              block
              :loading="loading.accepted"
              @click="updateStatus('accepted')"
            />
          </div>

          <div
            v-if="isDeclined"
            class="rounded-lg bg-error-light text-error text-center mt-2 py-1"
          >
            غير مقبولة
          </div>

          <div
            v-else-if="isHome && isAccepted"
            class="rounded-lg bg-success-light text-success text-center mt-2 py-1"
          >
            مقبولة
          </div>
        </div>
      </template>

      <template v-if="$canAddRecord()" #right>
        <div class="flex flex-col justify-center">
          <tailwind-edit-btn @click="openEditDialog" />

          <tailwind-delete-btn @click="openDeleteDialog" />
        </div>
      </template>
    </swipe-out>

    <portal to="modal">
      <repeat-record-dialog v-if="editModal" v-model="editModal" />

      <tailwind-delete-modal
        v-if="deleteModal"
        v-model="deleteModal"
        :loading="loading.delete"
        @delete="deleteRepeat"
      >
        انت على وشك حذف تكرار لسورة {{ record?.name }}.
      </tailwind-delete-modal>
    </portal>
  </li>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

// two way binding for vuex data
const { mapFields: mapRepeatRecord } = createHelpers({
  getterType: "repeat-record/getField",
  mutationType: "repeat-record/updateField",
});

export default {
  components: { SwipeOut },

  props: {
    record: { type: Object, required: true },
  },

  data: () => ({
    loading: {
      delete: false,
      edit: false,
      accepted: false,
      declined: false,
    },

    editModal: false,
    deleteModal: false,
  }),

  computed: {
    ...mapRepeatRecord(["repeatRecord"]),

    isDraft() {
      return this.record.status === "draft";
    },

    isDeclined() {
      return this.record.status === "declined";
    },

    isAccepted() {
      return this.record.status === "accepted";
    },

    isHome() {
      return this.record.type === "home";
    },

    dotColor() {
      return this.isDraft ? "bg-warning" : "bg-primary";
    },

    cardColor() {
      return this.isDraft ? "bg-warning-light" : "bg-white";
    },

    markColor() {
      return this.record.mark >= 9
        ? "text-success"
        : this.record.mark >= 5
        ? "text-warning"
        : "text-error";
    },
  },

  methods: {
    openEditDialog() {
      this.$store.commit("repeat-record/SET_REPEAT_RECORD", this.record);

      this.editModal = true;
    },

    openDeleteDialog() {
      this.$store.commit("repeat-record/SET_REPEAT_RECORD", this.record);

      this.deleteModal = true;
    },

    async deleteRepeat() {
      try {
        this.loading.delete = true;

        await this.$store.dispatch("repeat-record/delete");

        this.loading.delete = false;

        this.deleteModal = false;

        this.$store.commit("SHOW_SUCCESS_MESSAGE", "تم حذف التكرار بنجاح");
      } catch (error) {
        console.log(error);
      }
    },

    async updateStatus(status) {
      this.loading[status] = true;

      try {
        await this.$store.dispatch("repeat-record/updateStatus", {
          record: this.record,
          status,
        });

        await this.$store.dispatch("repeat-record/list");
      } catch (error) {}

      this.loading[status] = false;
    },
  },
};
</script>
