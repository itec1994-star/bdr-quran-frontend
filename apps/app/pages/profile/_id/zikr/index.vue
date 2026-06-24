<template>
  <div class="mx-6">
    <div class="flex items-center justify-between gap-x-5 py-8">
      <div class="text-2xl text-slate-800 flex-grow font-extrabold">
        {{ user.name }}
      </div>

      <img
        class="rounded-xl w-14 shadow-xl bg-transparent"
        :src="`https://api.evally.net/${user.image}`"
      />
    </div>

    <div class="salah-card rounded-lg p-4 mb-3" :class="salahBgColorClass">
      <div class="text-white text-5xl font-bold">
        {{ total | number("0,0") }}
        <small class="font-light text-lg"> / {{ expectedSalahNabi }}</small>
      </div>

      <div class="text-lg font-light text-white">تراكمي الصلاة عالنبي</div>
    </div>

    <div class="grid grid-cols-2 gap-3 mb-3">
      <button class="bg-white salah-card rounded-lg p-4">
        <div
          class="gradient-text text-3xl font-bold"
          :class="salahBgColorClass"
        >
          {{ normal | number("0,0") }}
        </div>

        <div class="text-lg font-light text-slate-400">عادي</div>
      </button>

      <button class="bg-white salah-card rounded-lg p-4">
        <div
          class="gradient-text text-3xl font-bold"
          :class="salahBgColorClass"
        >
          {{ formed | number("0,0") }}
        </div>

        <div class="text-lg font-light text-slate-400">صيغ</div>
      </button>
    </div>

    <salah-nabi-form-chart
      v-if="formedLabels.length"
      :labels="formedLabels"
      :values="formedValues"
    />

    <div v-else>
      <!-- empty placeholder -->
      <div class="bg-white rounded-xl flex flex-col items-center p-8 mb-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="0.5"
          stroke="currentColor"
          class="w-16 h-16 text-slate-400"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z"
          />
        </svg>

        <div class="text-slate-500 text-sm text-center">
          قم بإضافة صيغ حتى يظهر لك احصائيات عنها
        </div>
      </div>
    </div>

    <button
      class="w-full bg-white border-2 border-dashed border-success rounded-lg p-3 mb-3"
      @click="openZikrDialog"
    >
      <div class="text-center text-success font-medium text-xl">
        إضافة صلاة عالنبي
      </div>
    </button>

    <div class="bg-white rounded-xl shadow-lg p-8 mb-32">
      <div class="text-slate-800 text-xl font-bold">السجل</div>

      <small class="block text-slate-500 mb-6">
        اسحب نحو اليسار للتعديل أو الحذف
      </small>

      <template v-for="(zikr, index) in list">
        <swipe-out :key="index">
          <template v-slot="{ close }">
            <div class="flex gap-x-2 items-center" @click="close">
              <div class="text-lg font-bold text-slate-600">
                {{ zikr.quantity | number("0,0") }}
              </div>

              <div
                v-if="!zikr.form"
                class="text-xs text-slate-600 bg-slate-200 rounded px-2 py-1"
              >
                عادي
              </div>

              <div
                v-else
                class="text-xs text-success bg-success-light rounded px-2 py-1"
              >
                صيغة
              </div>
              <div class="flex-grow" />

              <span
                class="bg-slate-100 text-slate-500 text-sm font-medium rounded px-4 mx-2"
              >
                {{ zikr.date }}
              </span>
            </div>
          </template>

          <template #right="{ close }">
            <tailwind-delete-btn
              @click="deleteZikr(zikr, close)"
              class="mb-0"
            ></tailwind-delete-btn>
            <tailwind-edit-btn
              class="mb-0"
              @click="openZikrDialog(zikr)"
            ></tailwind-edit-btn>
          </template>
        </swipe-out>

        <div
          :key="(index + 1) * -1"
          class="border-t border-dashed border-slate-300 my-2"
        ></div>
      </template>
    </div>

    <portal to="modal">
      <tailwind-modal v-model="zirkModal">
        <h3 class="text-lg text-center font-bold text-slate-800 mb-4">
          الصلاة على النبي
        </h3>

        <div class="text-slate-500">التاريخ</div>

        <tailwind-input
          type="date"
          placeholder="ادخل التاريخ"
          v-model="activeItem.date"
        />

        <div class="text-slate-500">الكمية</div>

        <tailwind-input
          type="number"
          placeholder="ادخل الكمية"
          v-model.number="activeItem.quantity"
        />

        <div class="grid grid-cols-2">
          <div class="col-span-1">
            <label
              class="label border border-dashed rounded mb-2 px-4 py-2"
              :class="{ 'bg-primary-light border-primary': !activeItem.form }"
            >
              <span class="label-text">عادي</span>

              <input
                type="radio"
                name="mokoth"
                class="radio radio-sm checked:bg-primary"
                :checked="!activeItem.form"
                @input="activeItem.form = null"
              />
            </label>
          </div>

          <div class="col-span-1">
            <label
              class="label border border-dashed rounded mb-2 px-4 py-2"
              :class="{ 'bg-primary-light border-primary': activeItem.form }"
            >
              <span class="label-text">صيغ</span>

              <input
                type="radio"
                name="mokoth"
                class="radio radio-sm checked:bg-primary"
                :checked="activeItem.form"
                @input="activeItem.form = $SalahNabiForms[0]"
              />
            </label>
          </div>
        </div>

        <template v-if="activeItem.form">
          <div class="text-slate-500">الصيغة</div>

          <tailwind-select
            v-model="activeItem.form"
            :options="$SalahNabiForms"
            class="mb-6"
            placeholder="اختر السورة"
            searchable
          />
        </template>
        <button
          class="block-btn text-white font-bold shadow-lg mb-3"
          :class="zikrLoading ? 'bg-gray-400' : 'bg-primary'"
          :disabled="zikrLoading"
          @click="onSubmit"
        >
          حفظ التغييرات
        </button>

        <button
          class="block-btn border-2 text-slate-500 font-bold"
          @click="zirkModal = false"
        >
          الغاء
        </button>
      </tailwind-modal>
    </portal>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { SwipeOut } from "vue-swipe-actions";
import { mapGetters } from "vuex";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

const { mapFields: mapSalahNabi } = createHelpers({
  getterType: "salah-nabi/getField",
  mutationType: "salah-nabi/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,

    zirkModal: false,
    activeItem: {},
    zikrLoading: false,
  }),

  async fetch() {
    this.loading = true;

    const userId = this.$route.params.id;

    await this.$store.dispatch("salah-nabi/listByStudent", userId);

    this.loading = false;
  },

  computed: {
    ...mapGetters("salah-nabi", ["total", "formedLabels", "formedValues"]),

    ...mapSalahNabi([
      "studentSalahNabi.formed",
      "studentSalahNabi.normal",
      "studentSalahNabi.list",
      "studentSalahNabi.detailed_list",
    ]),

    user() {
      return this.$store.state.user || {};
    },

    expectedSalahNabi() {
      return this.$dayjs().diff("2024-09-03", "day") * 2500;
    },

    salahBgColorClass() {
      return this.total >= this.expectedSalahNabi
        ? "bg-gradient-success"
        : this.total >= this.expectedSalahNabi * 0.8
        ? "bg-gradient-warning"
        : "bg-gradient-error";
    },
  },

  methods: {
    openZikrDialog(zikr = {}) {
      this.zirkModal = true;

      this.activeItem = {
        date: new Date().toISOString().substring(0, 10),
        quantity: 0,
        student_id: this.user.id,
        form: null,
        ...zikr,
      };
    },

    async onSubmit() {
      this.zikrLoading = true;
      try {
        const id = this.activeItem.id || undefined;

        if (id) await this.update(id);
        else await this.create();

        this.$fetch();

        this.zirkModal = false;
      } catch (error) {}

      this.zikrLoading = false;
    },

    async create() {
      return this.$store.dispatch("salah-nabi/create", this.activeItem);
    },

    async update(id) {
      return this.$store.dispatch("salah-nabi/update", {
        id,
        data: this.activeItem,
      });
    },

    async deleteZikr(zikr, close) {
      try {
        await this.$store.dispatch("salah-nabi/delete", zikr.id);

        close();

        this.$fetch();
      } catch (error) {}
    },
  },
};
</script>

<style lang="postcss">
.bg-gradient-success {
  @apply bg-gradient-to-br from-success to-teal-500;
}

.bg-gradient-warning {
  @apply bg-gradient-to-br from-warning to-amber-500;
}

.bg-gradient-error {
  @apply bg-gradient-to-br from-error to-rose-700;
}

.gradient-text {
  background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.salah-card {
  @apply flex flex-col items-center text-center;
}
</style>
