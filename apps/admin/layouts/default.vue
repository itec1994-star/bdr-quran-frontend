<template>
  <abstract>
    <v-navigation-drawer
      v-model="drawer"
      color="dark"
      app
      dark
      right
      class="elevation-24"
    >
      <v-card color="dark">
        <v-card-text>
          <nuxt-link to="/">
            <v-img
              :src="require('~/assets/images/maana.svg')"
              contain
              width="120"
            ></v-img>
          </nuxt-link>
        </v-card-text>
      </v-card>
      <v-list>
        <template v-for="(item, i) in activeSideBarItems">
          <v-list-item
            v-if="!item.children"
            :key="i"
            color="white"
            nuxt
            :to="item.to"
          >
            <v-list-item-action>
              <v-icon class="gray-400--text">{{ item.icon }}</v-icon>
            </v-list-item-action>
            <v-list-item-content class="gray-400--text">
              <v-list-item-title> {{ item.title }} </v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-group
            v-else
            :key="(i + 1) * -1"
            no-action
            color="white"
            :group="item.group"
          >
            <template #activator>
              <v-list-item-action>
                <v-icon class="gray-400--text"> {{ item.icon }} </v-icon>
              </v-list-item-action>

              <v-list-item-content class="gray-400--text">
                <v-list-item-title> {{ item.title }} </v-list-item-title>
              </v-list-item-content>
            </template>

            <v-list-item-group v-model="item.opened">
              <v-list-item
                v-for="child in item.children"
                :key="child.title"
                color="white"
                nuxt
                exact
                :to="child.to"
              >
                <v-list-item-action>
                  <v-icon class="gray-400--text"> mdi-circle-small </v-icon>
                </v-list-item-action>
                <v-list-item-content class="gray-400--text">
                  <v-list-item-title> {{ child.title }} </v-list-item-title>
                </v-list-item-content>
              </v-list-item>
            </v-list-item-group>
          </v-list-group>
        </template>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="white">
      <v-container class="d-flex align-center" :fluid="isFullScreen">
        <c-btn-icon
          v-if="showMenu"
          icon
          tile
          small
          color="white"
          class="me-4"
          @click.stop="$store.commit('layout/TOGGLE_DRAWER')"
        >
          <v-icon color="dark"> mdi-menu </v-icon>
        </c-btn-icon>

        <v-toolbar-title class="font-weight-bold">
          معنى اونلاين
        </v-toolbar-title>

        <v-spacer />

        <v-autocomplete
          :value="selectedGroup"
          :items="filteredGroups"
          dense
          filled
          hide-details
          placeholder="يرجى اختيار المجموعة"
          class="mw-250px"
          @change="$store.commit('group/UPDATE_SELECTED_GROUP', $event)"
        >
          <template #selection="{ item }">
            <span class="gray-700--text subtitle-1 font-weight-medium me-2">
              مجموعة {{ item.text }}
            </span>
          </template>
        </v-autocomplete>
      </v-container>
      <v-spacer />
    </v-app-bar>

    <v-main app>
      <v-container class="pt-6" :fluid="isFullScreen">
        <Nuxt />
      </v-container>
    </v-main>
  </abstract>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import { fullScreen } from '~/mixins/index'

// two way binding for vuex data
const { mapFields: mapGroup } = createHelpers({
  getterType: 'group/getField',
  mutationType: 'group/updateField'
})

// two way binding for vuex data
const { mapFields: mapLayout } = createHelpers({
  getterType: 'layout/getField',
  mutationType: 'layout/updateField'
})

export default {
  mixins: [fullScreen],

  data() {
    return {
      sidebarMenuItems: [
        {
          icon: 'mdi-account-outline',
          title: 'الطلاب',
          group: /(students)/g,
          children: [
            {
              title: 'قائمة الطلاب',
              to: '/students'
            },
            {
              title: 'إضافة طالب',
              to: '/students/create'
            }
          ]
        },
        {
          icon: 'mdi-book-open-page-variant-outline',
          title: 'انتاج الحفظ - الجديد',
          group: /(hifz)/g,
          children: [
            {
              title: 'قائمة الانتاج',
              to: '/hifz'
            },
            {
              title: 'إضافة انتاج',
              to: '/hifz/create'
            }
          ]
        },

        {
          icon: 'mdi-file-sync-outline',
          title: 'التكرار',
          group: /(repeats)/g,
          children: [
            {
              title: 'قائمة التكرار',
              to: '/repeats'
            },
            {
              title: 'إضافة تكرار',
              to: '/repeats/create'
            },
            {
              title: 'إعدادات التكرار',
              to: '/repeats/settings'
            }
          ]
        },
        // {
        //   icon: 'mdi-magnify-expand',
        //   title: 'الحقيقة',
        //   group: /(truth)/g,
        //   children: [
        //     {
        //       title: 'قائمة البرامج',
        //       to: '/truth/programs'
        //     },
        //     {
        //       title: 'قائمة التيكتس',
        //       to: '/truth/tickets'
        //     }
        //   ]
        // },

        {
          icon: 'mdi-bookmark-outline',
          title: 'البرنامج',
          to: '/programs'
        },
        {
          icon: 'mdi-shape-outline',
          title: 'البرامج الديناميكية',
          to: '/dynamic-programs'
        },
        {
          icon: 'mdi-chart-bar',
          title: 'احصائيات البرامج',
          to: '/dynamic-programs/stats'
        },
        {
          icon: 'mdi-weather-night',
          title: 'رمضان',
          to: '/ramadan',
          disabled: !this.$config.enableRamadan
        },
        {
          icon: 'mdi-medal-outline',
          title: 'الانجازات',
          to: '/achievements',
          disabled: !this.$config.enableAchievements
        },
        {
          icon: 'mdi-account-group-outline',
          title: 'المجموعات',
          to: '/groups'
        },
        {
          icon: 'mdi-book-open-outline',
          title: 'السور',
          to: '/surahs'
        }
      ]
    }
  },

  computed: {
    ...mapGroup(['selectedGroup']),
    ...mapLayout(['drawer']),

    activeSideBarItems() {
      return this.sidebarMenuItems.filter((item) => !item.disabled)
    },

    filteredGroups() {
      return this.$store.getters['group/filteredGroups']
    },

    showMenu() {
      return !this.$vuetify.breakpoint.xlAndUp
    }
  }
}
</script>
