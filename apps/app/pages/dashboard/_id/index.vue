<template>
  <div
    dir="rtl"
    class="lg:h-screen font-alexandria overflow-auto bg-slate-200 py-8"
  >
    <div class="px-4 lg:px-8">
      <countdown
        v-if="!sessionEnded"
        ref="countdown"
        :duration="sessionTime"
        :auto-start="sessionStatus === 'active'"
        has-actions
        @pause="pauseSession"
        @resume="resumeSession"
        @end="endSession"
        @add="addTime"
      />

      <template v-else>
        <div class="text-center font-semibold text-6xl">انتهت الجلسة</div>

        <div class="tabs result-tabs flex justify-center mt-8">
          <a
            class="tab font-bold tab-bordered"
            :class="{ 'tab-active': activeTab === 'day' }"
            @click="setActiveTab('day')"
          >
            محصلة اليوم
          </a>

          <a
            class="tab font-bold tab-bordered"
            :class="{ 'tab-active': activeTab === 'session' }"
            @click="setActiveTab('session')"
          >
            الجلسة الحالية
          </a>
        </div>
      </template>

      <dashboard-summary-cards
        :seventh-enabled="!!activeGroup.seventh_enabled"
      />

      <div
        class="grid gap-8 mb-8"
        :class="{
          'lg:grid-cols-3': activeGroup.seventh_enabled,
          'lg:grid-cols-2': !activeGroup.seventh_enabled,
        }"
      >
        <div>
          <div class="bg-success-light rounded-lg shadow-card p-4 mb-6">
            <div class="text-xl text-success font-semibold mb-6">
              أوائل الجديد (اجازة)
            </div>

            <dashboard-top-new-ijaza-list />
          </div>

          <div class="bg-white rounded-lg shadow-card p-4 mb-6">
            <div class="text-xl text-slate-700 font-semibold mb-6">
              أوائل الجديد
            </div>

            <dashboard-top-new-list />
          </div>
        </div>

        <div v-if="activeGroup.seventh_enabled">
          <div class="bg-white rounded-lg shadow-card p-4 mb-6">
            <div class="text-xl text-slate-700 font-semibold mb-6">
              ركن الـ 7
            </div>

            <dashboard-seventh-corner-list />
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-card p-4">
          <div class="text-xl text-slate-700 font-semibold mb-6">
            أوائل التكرار
          </div>

          <dashboard-top-repeat-list />
        </div>

        <dashboard-log-list v-if="!sessionEnded" />
      </div>

      <div v-if="sessionEnded" class="bg-white rounded-lg shadow-card p-4">
        <div class="text-xl text-slate-700 font-semibold mb-3">
          لم يسمع حتى الآن
        </div>

        <dashboard-zero-list />
      </div>

      <div class="mb-8">
        <div v-if="sessionEnded" class="flex justify-center">
          <nuxt-link
            class="rounded-lg bg-primary text-white px-8 py-2"
            :to="`/dashboard/create?group=${session.group}`"
          >
            بدء جلسة جديدة
          </nuxt-link>
        </div>

        <div v-else class="flex justify-end gap-x-2">
          <nuxt-link
            class="rounded-lg bg-slate-100 text-slate-700 px-8 py-2"
            :to="`/dashboard`"
          >
            قائمة الفترات
          </nuxt-link>

          <button
            class="rounded-lg bg-error-light text-error px-8 py-2"
            @click="$store.dispatch('session/end', session.id)"
          >
            إنهاء
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { mapGetters } from "vuex";
import Pusher from "pusher-js";

const { mapFields: mapSession } = createHelpers({
  getterType: "session/getField",
  mutationType: "session/updateField",
});

const { mapFields: mapGroup } = createHelpers({
  getterType: "group/getField",
  mutationType: "group/updateField",
});

export default {
  layout: "empty",

  data: () => ({
    pusher: undefined,
    channel: undefined,
  }),

  async asyncData({ store, params, redirect }) {
    const sessionId = params.id;

    try {
      await store.dispatch("session/get", sessionId);
    } catch (error) {
      console.log(error);
      // redirect to create
      redirect("/dashboard/create");
    }

    // check if he has access to the dashboard
    // otherwise, redirect to 404 not found
    try {
      const permissions = store.state.permissions;
      const sessionGroup = store.state.session?.session?.group;

      const hasAccess = permissions.some((permission) =>
        permission.includes(sessionGroup)
      );

      if (!hasAccess) redirect("/404");
    } catch (error) {
      console.log(error);
      redirect("/dashboard");
    }
  },

  mounted() {
    this.pusher = new Pusher("5874663beb8c955a38d6", {
      cluster: "us2",
    });

    this.channel = this.pusher.subscribe(`dashboard.${this.session.group}`);

    this.channel.bind("records.add", (data) => this.refreshPage());

    this.channel.bind("records.update", (data) => this.refreshPage());

    this.channel.bind("dashboard.update", (data) => this.refreshPage());
  },

  beforeDestroy() {
    this.pusher.unsubscribe(`dashboard.${this.session.group}`);
  },

  computed: {
    ...mapSession(["session", "activeTab"]),
    ...mapGroup(["groups"]),

    ...mapGetters("session", ["sessionEnded", "sessionTime", "sessionStatus"]),

    activeGroup() {
      return this.groups.find((group) => group.name === this.session.group);
    },
  },

  methods: {
    refreshPage() {
      this.$nuxt.refresh();
    },

    pauseSession() {
      this.$store.dispatch("session/pause", this.session.id);
    },

    resumeSession() {
      this.$store.dispatch("session/resume", this.session.id);
    },

    addTime() {
      this.$store.dispatch("session/addTime", 5);
    },

    endSession() {
      if (!this.session || !this.session.id) {
        console.warn("No session ID, aborting endSession");
        return;
      }

      this.$store.dispatch("session/end", this.session.id).catch((error) => {
        console.error("Error ending session:", error);
      });
    },

    setActiveTab(tab) {
      this.activeTab = tab;

      this.$nuxt.refresh();
    },
  },
};
</script>

<style>
.result-tabs {
  --bc: 259 81% 57%;
}
</style>
