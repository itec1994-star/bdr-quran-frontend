<template>
  <div class="bg-white rounded shadow-lg p-4 mb-4">
    <div v-for="(item, index) in truth_situations" :key="index">
      <ramadan-input-bir-radio v-model="item.is_positive" :index="index" />

      <tailwind-select
        v-model="item.type"
        placeholder="اختر النوع"
        :options="situationTypes"
        :reduce="(item) => item.value"
        label="text"
        class="mb-2"
        dense
      >
      </tailwind-select>

      <validation-provider
        v-slot="{ errors }"
        :key="index"
        :name="`التوصيف-${index}`"
        rules="required"
      >
        <div class="flex gap-x-2">
          <tailwind-input
            v-model="item.description"
            dense
            class="flex-grow mb-4"
            placeholder="يرجى التوصيف بدقة"
            :errors="errors.length ? ['التوصيف مطلوب'] : []"
          />

          <tailwind-btn-icon
            class="bg-error-light text-error"
            @click="remove(index)"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
            />
          </tailwind-btn-icon>
        </div>
      </validation-provider>

      <transition name="fade">
        <tailwind-switch
          v-if="!item.is_positive"
          v-model="item.is_corrected"
          class="py-2"
        >
          هل صححت الموقف ؟
        </tailwind-switch>
      </transition>

      <hr class="border-t-2 border-dashed my-4" />
    </div>

    <tailwind-create-btn icon @click="add" />
  </div>
</template>

<script>
import { mapMultiRowFields } from "vuex-map-fields";
import { ValidationProvider } from "vee-validate";

export default {
  components: { ValidationProvider },

  data: () => ({
    situationTypes: [
      { text: "بر الأهل", value: "parents" },
      { text: "أخوة", value: "siblings" },
      { text: "واجبات منزل", value: "chores" },
    ],
  }),

  computed: {
    ...mapMultiRowFields("truth", ["truth.truth_situations"]),
  },

  methods: {
    add() {
      this.$store.commit("truth/ADD_SITUATION");
    },

    remove(index) {
      this.$store.commit("truth/REMOVE_SITUATION", index);
    },
  },
};
</script>

<style></style>
