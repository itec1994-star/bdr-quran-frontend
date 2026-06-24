<template>
  <div class="min-h-screen">
    <misc-rida-background />

    <div class="bg-slate-100 flex items-center w-full gap-x-5 py-4 px-6">
      <div class="flex-grow text-slate-800 text-2xl font-bold">
        إضافة برنامج رضا لـ {{ user.name }}
      </div>
    </div>

    <div class="mx-6 mb-[60px]" ref="content">
      <div class="sticky top-0 pt-2 pb-1 bg-slate-100 z-50">
        <rida-mark-bar :mark="totalPoints" class="mb-8" />
      </div>

      <program-date-select v-model="date" />

      <div v-if="activeTab === 0" class="py-6">
        <div v-for="category in positiveCategories" :key="category.name">
          <div class="font-bold text-center text-xl mb-2">
            {{ category.name }}
          </div>

          <template v-if="category.reda_sub_category">
            <div
              v-for="subCategory in category.reda_sub_category"
              :key="subCategory.name"
            >
              <div class="text-lg font-medium mb-1">{{ subCategory.name }}</div>

              <div class="grid grid-cols-3 gap-4 mb-2">
                <rida-tap-btn
                  v-for="rida in subCategory.reda_items"
                  :key="rida.key"
                  :rida="rida"
                  :active="ridaFields[rida.id]"
                  @click="onRidaItemClicked(rida)"
                />
              </div>
            </div>
          </template>

          <div class="grid grid-cols-3 gap-4 mb-2">
            <rida-tap-btn
              v-for="rida in category.reda_items"
              :key="rida.key"
              :rida="rida"
              :active="ridaFields[rida.id]"
              @click="onRidaItemClicked(rida)"
            />
          </div>

          <div class="border-2 border-dashed border-slate-300 my-8" />
        </div>

        <div class="flex justify-end gap-x-2 mt-6">
          <button
            class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
            @click="$router.push(`/profile/${user.id}/rida`)"
          >
            الغاء
          </button>

          <button
            class="btn px-8 min-h-[40px] h-[40px] py-0 btn-primary"
            @click="activeTab = 1"
          >
            التالي
          </button>
        </div>
      </div>

      <div v-else>
        <div v-for="category in negativeCategories" :key="category.name">
          <div class="font-bold text-center text-xl mb-2">
            {{ category.name }}
          </div>

          <template v-if="category.reda_sub_category">
            <div
              v-for="subCategory in category.reda_sub_category"
              :key="category.name"
            >
              <div class="text-lg font-medium mb-1">{{ subCategory.name }}</div>

              <div class="grid grid-cols-3 gap-4 mb-2">
                <rida-tap-btn
                  v-for="rida in subCategory.reda_items"
                  :key="rida.key"
                  :rida="rida"
                  :active="ridaFields[rida.id]"
                  @click="onRidaItemClicked(rida)"
                />
              </div>
            </div>
          </template>

          <div class="grid grid-cols-3 gap-4 mb-2">
            <rida-tap-btn
              v-for="rida in category.reda_items"
              :key="rida.key"
              :rida="rida"
              :active="ridaFields[rida.id]"
              @click="onRidaItemClicked(rida)"
            />
          </div>

          <div class="border-2 border-dashed border-slate-300 my-8" />
        </div>

        <div class="flex justify-end gap-x-2 mt-6">
          <button
            class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
            @click="activeTab = 0"
          >
            السابق
          </button>

          <button
            class="btn px-8 min-h-[40px] h-[40px] py-0 btn-primary"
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
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";
import notificationSound from "~/assets/sounds/success.mp3";

const { mapFields: mapRida } = createHelpers({
  getterType: "rida/getField",
  mutationType: "rida/updateField",
});

export default {
  data: () => ({
    activeTab: 0,
    loading: false,

    date: new Date(),
    ridaFields: {},

    editMode: false,
    id: "create",

    notificationSound,
  }),

  async fetch() {
    this.id = this.$route.params.rida_id;
    this.editMode = this.id !== "create";

    await this.$store.dispatch("rida/categories");

    if (this.editMode) {
      const payload = { date: this.id, studentId: this.user.id };

      await this.$store.dispatch("rida/get", payload);

      this.date = this.program.date;

      // fill rida
      this.program.reda_records.forEach((record) => {
        this.$set(this.ridaFields, record.reda_item.id, {
          reda_item_id: record.reda_item.id,
          count: 1,
          points: record.reda_item.points,
        });
      });
    }
  },

  computed: {
    ...mapRida(["categories", "program"]),

    ...mapGetters("rida", ["positiveCategories", "negativeCategories"]),

    // Computed property to convert ridaFields object to an array
    ridaFieldsArray() {
      // Using Object.values to transform the object values into an array
      // You can include additional logic here to filter or modify the data as needed
      return Object.values(this.ridaFields).map((field) => ({ ...field }));
    },

    totalPoints() {
      return this.ridaFieldsArray.reduce((accumulator, field) => {
        return accumulator + (field.points || 0);
      }, 0);
    },

    user() {
      return this.$store.state.user || {};
    },
  },

  methods: {
    onRidaItemClicked(item) {
      // Check If the item exists, remove it
      if (this.ridaFields[item.id]) this.$delete(this.ridaFields, item.id);
      // else, add it with a count of 1
      else
        this.$set(this.ridaFields, item.id, {
          reda_item_id: item.id,
          count: 1,
          points: item.points,
        });
    },

    playNotification() {
      var audio = new Audio(this.notificationSound);

      audio.play();
    },

    async submitFunction() {
      const payload = {
        date: this.$dayjs(this.date).format("YYYY-MM-DD"),

        data: this.ridaFieldsArray,
      };

      return this.editMode
        ? this.$store.dispatch("rida/update", payload)
        : this.$store.dispatch("rida/create", payload);
    },

    async submitForm() {
      this.loading = true;

      try {
        await this.submitFunction();

        this.$router.push(`/profile/${this.user.id}/rida`);
      } catch (error) {
        console.log(error);
      }
      this.loading = false;
    },
  },
};
</script>

<style></style>
