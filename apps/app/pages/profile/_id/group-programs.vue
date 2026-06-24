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

    <div v-if="!isCircleTeacher" class="bg-white rounded-xl shadow-lg p-8 mb-6 text-center text-slate-500">
      هذه الصفحة مخصصة لاستاذ الحلقة فقط
    </div>

    <div v-else>
       <div class="mb-6" v-if="groups.length > 1">
          <label class="block text-sm font-medium text-slate-700 mb-2">اختر المجموعة</label>
          <tailwind-select 
              v-model="selectedGroup" 
              :options="groups" 
              label="name" 
              placeholder="اختر المجموعة"
              :clearable="false"
           />
       </div>

       <div v-if="selectedGroup" class="bg-white rounded-xl shadow-lg p-4 mb-24">
          <group-programs :group-name="selectedGroup.name" :key="selectedGroup.id" />
       </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import GroupPrograms from "~/components/groups/GroupPrograms.vue";

export default {
  components: { GroupPrograms },
  data: () => ({
    selectedGroup: null
  }),
  async fetch() {
    const userId = this.$route.params.id
    // Ensure we have the latest user data including teaching groups
    // The store action checkCircleTeacher should have populated this
    if (this.groups.length > 0 && !this.selectedGroup) {
       this.selectedGroup = this.groups[0]
    }
  },
  computed: {
    ...mapState(['isCircleTeacher', 'circleTeacherGroups', 'user']),
    
    groups() {
      const list = this.circleTeacherGroups || []
      const unique = []
      const map = new Map()
      for (const item of list) {
          if(!map.has(item.id)){
              map.set(item.id, true)
              unique.push(item)
          }
      }
      return unique
    }
  },
  watch: {
    groups: {
      immediate: true,
      handler(val) {
        if (val && val.length > 0 && !this.selectedGroup) {
          this.selectedGroup = val[0]
        }
      }
    }
  }
}
</script>
