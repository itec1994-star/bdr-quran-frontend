<template>
  <li class="mb-8 mr-6 rounded-lg bg-white px-6 py-3 shadow-md">
    <div
      class="absolute w-6 h-6 rounded-full -right-3 border border-white"
      :class="logColor"
    />

    <div class="flex items-center justify-between">
      <button
        class="text-lg font-semibold text-gray-900"
        @click="$emit('click')"
      >
        {{ logTitle }}
      </button>

      <span
        v-if="log.additional_info.mark"
        class="text-lg font-bold mr-1"
        :class="markColor"
      >
        {{ log.additional_info.mark }}/10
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
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z"
        />
      </svg>

      <div class="flex items-center font-medium text-slate-600">
        {{ log.date | dateFromNow }}

        <span
          class="flex items-center rounded bg-slate-200 text-gray-600 px-3 mr-2"
        >
          {{ log.date }}
        </span>
      </div>
    </div>

    <div v-if="isHome" class="flex items-center text-sm mb-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1"
        stroke="currentColor"
        class="text-accent w-5 h-5 ml-2 mb-1"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>

      <div class="font-medium text-accent">تحضير في المنزل</div>
    </div>

    <div v-else class="flex items-center text-sm mb-2">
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
          {{ log.additional_info.reciter_name || "غير معروف" }}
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
        <template v-if="log.type === 'hifz'">
          <strong>{{ log.additional_info.new_pages || "لا يوجد" }}</strong> جديد
          |
          <strong>{{ log.additional_info.old_pages || "لا يوجد" }}</strong> قديم
        </template>

        <template v-else>
          <template v-if="log.additional_info.method">
            {{ $getMethod(log.additional_info.method).label }}
          </template>

          {{ log.additional_info.repeats }} مرة
        </template>
      </div>
    </div>

    <div v-if="isAccepted" class="flex items-center text-sm">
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
        {{
          log.additional_info.notes ||
          log.additional_info.details ||
          "لا يوجد ملاحظات"
        }}
      </div>
    </div>

    <!-- draft hifz record -->
    <template v-if="isHifz && isDraft && $canAddRecord()">
      <div class="flex gap-x-2 mt-4">
        <tailwind-decline-btn
          block
          :loading="loading.declined"
          @click="updateStatus('declined')"
        />

        <tailwind-edit-btn block @click="$emit('click')" />

        <tailwind-accept-btn
          block
          :loading="loading.accepted"
          @click="updateStatus('accepted')"
        />
      </div>

      <div
        class="bg-primary-light text-primary border-2 border-dashed border-primary p-3 rounded-lg flex items-center text-sm mt-2"
      >
        في حال لم تقبل كامل الكمية: قم بالتعديل وإدخال الكمية المقبولة فقط
      </div>
    </template>

    <!-- draft repeat record -->
    <div
      v-else-if="!isHifz && isDraft && $canAddRecord()"
      class="flex gap-x-2 mt-4"
    >
      <tailwind-decline-btn
        block
        :loading="loading.declined"
        @click="updateRepeatStatus('declined')"
      />

      <tailwind-accept-btn
        block
        :loading="loading.accepted"
        @click="updateRepeatStatus('accepted')"
      />
    </div>

    <!-- home declined record -->
    <div
      v-if="isHome && isDeclined"
      class="rounded-lg bg-error-light text-error text-center mt-2 py-1"
    >
      غير مقبولة
    </div>

    <!-- home accepted record -->
    <div
      v-if="isHome && isAccepted"
      class="rounded-lg bg-success-light text-success text-center mt-2 py-1"
    >
      مقبولة
    </div>
  </li>
</template>

<script>
export default {
  props: {
    log: { type: Object, required: true },
  },

  data: () => ({
    loading: {
      accepted: false,
      declined: false,
    },
  }),

  computed: {
    isDraft() {
      return this.log.additional_info.status === "draft";
    },

    isHome() {
      return this.log.additional_info.type === "home";
    },

    isAccepted() {
      return this.log.additional_info.status === "accepted";
    },

    isDeclined() {
      return this.log.additional_info.status === "declined";
    },

    isHifz() {
      return this.log.type === "hifz";
    },

    logColor() {
      if (this.isDeclined) return "bg-error";

      if (this.isDraft) return "bg-warning";

      if (this.log.type === "repeat") return "bg-accent";

      if (this.isAccepted) return "bg-success";
    },

    markColor() {
      const mark = this.log.additional_info.mark || 0;

      return mark >= 9
        ? "text-success"
        : mark >= 5
        ? "text-warning"
        : "text-error";
    },

    logTitle() {
      if (this.log.type === "hifz") {
        return `حفظ ${this.log.name}`;
      }

      if (this.log.additional_info.state === "n") {
        return `تكرار ${this.log.name}`;
      }

      let message = "";
      const total = this.log.additional_info.total;

      switch (true) {
        case total === 1:
          message = "ما قبل المحاولة: ";
          break;

        case total === 2:
          message = "محاولة ربط";
          break;

        case total === 3:
          message = "ربط";
          break;

        case total <= 7:
          message = "ركن الـ 7";
          break;

        default:
          message = "تكرار";
          break;
      }

      return message + ` ${this.log.name}`;
    },
  },

  methods: {
    async updateStatus(status) {
      this.loading[status] = true;
      try {
        await this.$store.dispatch("hifz/updateStatus", {
          record: this.log.additional_info,
          status,
        });

        const userId = this.$route.params.id;

        await this.$store.dispatch("log/get", userId);
      } catch (error) {}
      this.loading[status] = false;
    },

    async updateRepeatStatus(status) {
      this.loading[status] = true;

      try {
        await this.$store.dispatch("repeat-record/updateStatus", {
          record: this.log.additional_info,
          status,
        });

        const userId = this.$route.params.id;

        await this.$store.dispatch("log/get", userId);
      } catch (error) {}

      this.loading[status] = false;
    },
  },
};
</script>

<style></style>
