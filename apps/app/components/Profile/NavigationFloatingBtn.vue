<template>
  <!-- create floating button -->
  <div class="fixed z-50 top-0 left-0 ml-4 mt-4">
    <div
      v-if="filteredGroups.length"
      class="flex justify-center items-center rounded-full bg-white text-primary shadow-lg w-8 h-8"
    >
      <nuxt-link
        v-if="filteredGroups.length === 1"
        :to="`/groups/${filteredGroups[0].name}`"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1"
          stroke="currentColor"
          class="w-5 h-5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
          />
        </svg>
      </nuxt-link>

      <button v-else @click="showNavigationMenu = true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1"
          stroke="currentColor"
          class="w-5 h-5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
    </div>

    <!-- create navigation menu -->
    <transition name="fade">
      <div
        v-if="showNavigationMenu"
        class="fixed inset-0 bg-black bg-opacity-50 z-50"
        @click="showNavigationMenu = false"
      ></div>
    </transition>

    <!-- sidebar -->
    <transition name="slide-x">
      <div
        v-if="showNavigationMenu"
        class="fixed top-0 right-0 w-64 h-full bg-white z-50 shadow-lg"
      >
        <div class="container bg-slate-50 py-4">
          <div class="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6 ml-4 text-primary"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
              />
            </svg>
            <div class="text-xl font-semibold text-gray-700">المجموعات</div>
          </div>
        </div>

        <!-- loop over filtered groups -->
        <!-- and create list item using tailwindcss -->
        <div class="container pt-3">
          <!-- Home Link -->
          <nuxt-link to="/" class="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-5 h-5 text-primary"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            <div class="text-gray-700 pr-2">الرئيسية</div>
          </nuxt-link>

          <hr class="-mx-6 my-3 border-dashed" />

          <!-- Centralized Entry Link -->
          <template v-if="$store.getters['hasPermission']('access_centralized_entry')">
            <nuxt-link to="/entry" class="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-5 h-5 text-primary"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              <div class="text-gray-700 pr-2">إدخال مركزي</div>
            </nuxt-link>

            <hr class="-mx-6 my-3 border-dashed" />
          </template>

          <!-- Points Management Link -->
          <template v-if="$store.getters['hasPermission']('access_points_management')">
            <nuxt-link to="/points-management" class="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-5 h-5 text-primary"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <div class="text-gray-700 pr-2">إدارة النقاط</div>
            </nuxt-link>

            <hr class="-mx-6 my-3 border-dashed" />
          </template>

          <div v-for="(group, index) in filteredGroups" :key="group.name">
            <nuxt-link :to="`/groups/${group.name}`" class="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                class="text-primary"
                height="20"
                width="20"
              >
                <path
                  d="M10 10Zm0 4.167q-1.729 0-2.948-1.219Q5.833 11.729 5.833 10q0-1.729 1.219-2.948Q8.271 5.833 10 5.833q1.729 0 2.948 1.219Q14.167 8.271 14.167 10q0 1.729-1.219 2.948-1.219 1.219-2.948 1.219Zm0-.667q1.458 0 2.479-1.021Q13.5 11.458 13.5 10q0-1.458-1.021-2.479Q11.458 6.5 10 6.5q-1.458 0-2.479 1.021Q6.5 8.542 6.5 10q0 1.458 1.021 2.479Q8.542 13.5 10 13.5Z"
                />
              </svg>
              <div class="text-gray-700 pr-2">
                {{ group.slug }}
              </div>
            </nuxt-link>

            <!-- render hr if not the last item -->
            <hr
              v-if="index !== filteredGroups.length - 1"
              class="-mx-6 my-3 border-dashed"
            />
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  data: () => ({
    showNavigationMenu: false,
  }),

  fetch() {},

  computed: {
    filteredGroups() {
      return this.$store.getters["group/filteredGroups"];
    },
  },
};
</script>

<style></style>
