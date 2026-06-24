<template>
  <div class="py-4">
    <div v-for="(item, index) in prep_hifz_records" :key="index">
      <div class="text-slate-600 mb-1">اسم السورة</div>

      <div class="flex gap-x-2 mb-2">
        <validation-provider
          v-slot="{ errors }"
          :name="`prep-surah-${index}`"
          rules="required"
          class="flex-grow"
        >
          <lookup-surah
            v-model="item.name"
            dense
            :disabled="disabled"
            :errors="errors.length ? ['اسم السورة مطلوب'] : []"
          />
        </validation-provider>

        <tailwind-btn-icon
          v-if="!disabled"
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

      <!-- grid 2 columns -->
      <div class="grid grid-cols-2 gap-x-4">
        <div class="col-span-1">
          <div class="text-slate-600 mb-1">صفحات الجديد</div>

          <tailwind-input
            v-model="item.new_pages"
            dense
            :disabled="disabled"
            class="text-sm mb-2"
            type="number"
            placeholder="صفحات الجديد"
          />
        </div>

        <div class="col-span-1">
          <div class="text-slate-600 mb-1">صفحات القديم</div>

          <tailwind-input
            v-model="item.old_pages"
            dense
            :disabled="disabled"
            class="mb-2"
            type="number"
            placeholder="صفحات القديم"
          />
        </div>
      </div>

      <hr class="border-t-2 border-dashed my-2" />
    </div>

    <tailwind-create-btn v-if="!disabled" icon @click="add" />
  </div>
</template>

<script>
import { ValidationProvider } from "vee-validate";
import { mapMultiRowFields } from "vuex-map-fields";

export default {
  components: { ValidationProvider },

  props: {
    disabled: { type: Boolean, default: false },
  },

  computed: {
    ...mapMultiRowFields("truth", ["truth.prep_hifz_records"]),
  },

  methods: {
    add() {
      this.$store.commit("truth/ADD_PREP_HIFZ");
    },

    remove(index) {
      this.$store.commit("truth/REMOVE_PREP_HIFZ", index);
    },
  },

  created() {
    this.add();
  },
};
</script>

<style></style>
