<template>
  <div class="mx-6">
    <div class="flex items-center gap-x-5 py-8">
      <img
        class="rounded-xl w-14 shadow-xl bg-transparent"
        :src="`https://api.evally.net/${user.image}`"
      />

      <div class="text-2xl text-slate-700 flex-grow font-extrabold">
        {{ user.name }}
      </div>

      <nuxt-link to="/ramadan-faq">
        <floating-faq />
      </nuxt-link>
    </div>

    <ramadan-colors-card class="mb-6" :colors="colors" />

    <div class="text-base">وسطي العلامة</div>

    <ramadan-mark-bar :mark="statistics.mark" />

    <div class="grid gap-y-6 mb-6">
      <nuxt-link
        v-if="canEdit"
        class="bg-primary rounded-lg shadow-lg text-center text-white font-medium text-xl p-4"
        :to="`/profile/${user.id}/ramadan/program/create`"
      >
        إضافة برنامج
      </nuxt-link>
    </div>

    <div class="bg-white rounded-lg shadow p-4 mb-4">
      <div class="text-lg font-black mb-4">هدف الجديد</div>

      <ramadan-stats-chart
        :actual="statistics.new_pages"
        :expected="ramadan * newPagesGoal"
        label="صفحة"
      />
    </div>

    <div class="bg-white rounded-lg shadow p-4 mb-4">
      <div class="text-lg font-black mb-4">هدف المراجعة</div>

      <ramadan-stats-chart
        :actual="statistics.tikrar_pages"
        :expected="ramadan * tikrarPagesGoal"
        label="صفحة"
      />
    </div>

    <div class="bg-white rounded-lg shadow p-4 mb-4">
      <div class="text-lg font-black mb-4">التهليل</div>

      <ramadan-stats-chart
        :actual="statistics.tahlil"
        :expected="ramadan * 2500"
      />
    </div>

    <div class="bg-white rounded-lg shadow p-4 mb-4">
      <div class="text-lg font-black mb-4">الختمة العادية</div>

      <ramadan-stats-chart
        :actual="statistics.tilaweh"
        :expected="ramadan * 60"
        label="صفحة"
      />
    </div>

    <div class="bg-white rounded-lg shadow p-4 mb-4">
      <div class="text-lg font-black mb-4">الختمة المجودة</div>

      <ramadan-stats-chart
        :actual="statistics.tilaweh_m"
        :expected="ramadan * 20"
        label="صفحة"
      />
    </div>

    <div class="bg-white rounded-lg shadow-lg p-6 mb-32">
      <div class="text-slate-800 text-xl font-bold">السجل</div>

      <div class="mb-3">
        <small class="block text-slate-500">
          اضغط على التاريخ لاستعراض البرنامج
        </small>

        <small v-if="canEdit" class="block text-slate-500">
          اسحب نحو اليسار للتعديل أو الحذف
        </small>
      </div>

      <div v-for="(program, index) in programs" :key="index">
        <swipe-out>
          <template v-slot="{ close }">
            <div class="flex justify-between" @click="close">
              <nuxt-link
                :to="`/profile/${user.id}/ramadan/program/${program.id}?mode=view`"
                class="text-slate-500 text-sm font-medium rounded"
              >
                {{ $dateRamadan(program.date) }}
              </nuxt-link>

              <ramadan-points-result small :result="program" />
            </div>
          </template>

          <template v-if="canEdit" #right="{ close }">
            <tailwind-delete-btn
              @click="deleteProgram(program.id, close)"
            ></tailwind-delete-btn>
            <tailwind-edit-btn
              @click="
                $router.push(
                  `/profile/${user.id}/ramadan/program/${program.id}`
                )
              "
            ></tailwind-edit-btn>
          </template>
        </swipe-out>

        <div class="border-t border-dashed border-slate-300 my-2"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { SwipeOut } from "vue-swipe-actions";
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

const { mapFields: mapRamadan } = createHelpers({
  getterType: "ramadan/getField",
  mutationType: "ramadan/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;
    const userId = this.$route.params.id;

    await this.$store.dispatch("ramadan/listByStudent", userId);

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    ...mapRamadan(["programs", "statistics", "colors"]),

    ...mapGetters(["newPagesGoal", "tikrarPagesGoal"]),

    ramadan() {
      // get different in days between 2025-03-01 and today (using dayjs) and multiply it buy 2
      return Math.min(this.$dayjs(this.$dayjs()).diff("2025-02-28", "day"), 30);
    },

    canEdit() {
      const hasEditAccess =
        this.$route.params.id == this.$cookies.get("user")?.id;

      return this.$canAddRecord() || hasEditAccess;
    },
  },

  methods: {
    async deleteProgram(programId, close) {
      try {
        await this.$store.dispatch("ramadan/delete", programId);

        close();

        this.$fetch();
      } catch (error) {}
    },
  },
};
</script>

<style></style>
