<template>
  <div class="container my-4">
    <div class="text-xl text-center font-bold mb-8">توزيع نقاط برنامج رضا</div>

    <tailwind-info-alert>
      حتى تنال درجة الرضا يجب عليك تحصيل 25 نقطة يومياً
    </tailwind-info-alert>

    <table class="min-w-full divide-y divide-gray-200 mb-8">
      <tbody class="bg-white divide-y divide-gray-200">
        <template v-for="category in categories">
          <!-- Category Row -->
          <tr class="bg-rida">
            <td class="px-6 py-4 font-bold text-white text-center" colspan="3">
              {{ category.name }}
            </td>
          </tr>
          <!-- Category Items -->
          <template v-for="item in category.reda_items">
            <tr>
              <td class="px-6 py-2 text-sm text-gray-900">
                {{ item.title }}

                <div class="text-slate-500">
                  {{ item.description }}
                </div>
              </td>

              <td
                class="text-left font-bold text-lg px-6 py-2"
                :class="item.points > 0 ? 'text-rida' : 'text-error'"
              >
                {{ item.points }}
              </td>
            </tr>
          </template>
          <!-- Subcategories -->
          <template v-for="subCategory in category.reda_sub_category">
            <tr class="bg-slate-200">
              <td class="px-6 py-4 text-sm font-bold text-gray-900" colspan="3">
                {{ subCategory.name }}
              </td>
            </tr>
            <!-- Subcategory Items -->
            <template v-for="subItem in subCategory.reda_items">
              <tr>
                <td class="pl-6 pr-12 py-2 text-sm text-gray-900">
                  {{ subItem.title }}
                </td>

                <td
                  class="text-left font-bold text-lg px-6 py-2"
                  :class="subItem.points > 0 ? 'text-rida' : 'text-error'"
                >
                  {{ subItem.points }}
                </td>
              </tr>
            </template>
          </template>
        </template>
      </tbody>
    </table>

    <div class="flex justify-center">
      <nuxt-link class="btn btn-primary px-8" :to="`/profile/${user.id}/rida`">
        العودة
      </nuxt-link>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapRida } = createHelpers({
  getterType: "rida/getField",
  mutationType: "rida/updateField",
});

export default {
  async fetch() {
    await this.$store.dispatch("rida/categories");
  },

  computed: {
    ...mapRida(["categories"]),

    user() {
      return this.$store.state.user || {};
    },
  },
};
</script>
