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
    <div class="bg-white rounded-xl shadow-lg p-8 mb-6">
      <div class="text-xl text-slate-800 font-bold mb-4">ترتيب البرنامج</div>
      <div class="mb-4">
        <div class="text-slate-500">اختر البرنامج</div>
        <tailwind-select v-model="programId" :options="programOptions" searchable />
      </div>
      <div v-if="!canView" class="text-slate-500">
        هذه الصفحة مخصصة لاستاذ الحلقة فقط
      </div>
      <div v-else>
        <div class="flex gap-2 mb-4">
          <button
            class="px-4 py-2 rounded-lg text-sm font-bold"
            :class="rankingTab === 'individual' ? 'bg-primary text-white' : 'bg-gray-100 text-slate-600'"
            @click="rankingTab = 'individual'"
          >
            ترتيب الأفراد
          </button>
          <button
            class="px-4 py-2 rounded-lg text-sm font-bold"
            :class="rankingTab === 'team' ? 'bg-primary text-white' : 'bg-gray-100 text-slate-600'"
            @click="rankingTab = 'team'"
          >
            ترتيب الفرق
          </button>
        </div>

        <div v-if="rankingTab === 'individual'">
          <div v-for="item in ranking" :key="item.id" class="flex justify-between mb-2">
            <div class="font-bold text-slate-800">{{ item.name }}</div>
            <div class="text-slate-500">جواهر: {{ item.total_gems }}</div>
          </div>
        </div>

        <div v-if="rankingTab === 'team'">
          <div v-if="teamRankingLoading" class="text-slate-500">جاري التحميل...</div>
          <div v-else>
            <div v-for="(item, index) in teamRanking" :key="item.team_id || 'unassigned'" class="mb-3">
              <div
                class="flex justify-between cursor-pointer"
                @click="toggleTeam(item.team_id)"
              >
                <div class="font-bold text-slate-800">
                  <span class="text-slate-400 me-2">{{ index + 1 }}</span>
                  {{ item.team_name || 'بدون فريق' }}
                  <span class="text-xs text-slate-400">({{ item.members_count }})</span>
                </div>
                <div class="text-slate-500">جواهر: {{ item.total_gems }}</div>
              </div>
              <div v-if="expandedTeams.includes(item.team_id)" class="mt-1 mr-6 border-r-2 border-gray-200 pr-3">
                <div v-for="member in item.members" :key="member.id" class="flex justify-between py-1 text-sm">
                  <div class="text-slate-600">{{ member.name }}</div>
                  <div class="text-slate-400">{{ member.total_gems }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data: () => ({ programId: null, ranking: [], rankingTab: 'individual', teamRanking: [], teamRankingLoading: false, expandedTeams: [] }),
  async fetch() {
    const userId = this.$route.params.id
    await this.$store.dispatch('dynamic-program/listAssigned', userId)
  },
  computed: {
    user() {
      return this.$store.state.user || {}
    },
    canView() {
      return this.$canAddRecord()
    },
    programOptions() {
      const assigned = this.$store.state['dynamic-program'].assigned || []
      return assigned.map((p) => ({ text: p.name, value: p.id }))
    }
  },
  watch: {
    programId() {
      this.rankingTab = 'individual'
      this.teamRanking = []
      this.expandedTeams = []
      this.load()
    },
    rankingTab(val) {
      if (val === 'team' && !this.teamRanking.length && this.programId) {
        this.loadTeamRanking()
      }
    }
  },
  methods: {
    async load() {
      if (!this.programId) return
      const res = await this.$axios.$get(
        `/dynamic-programs/${this.programId}/students`,
        { params: { group: this.user.group } }
      )
      this.ranking = res || []
    },
    toggleTeam(teamId) {
      const key = teamId ?? 'unassigned'
      const idx = this.expandedTeams.indexOf(key)
      if (idx === -1) {
        this.expandedTeams.push(key)
      } else {
        this.expandedTeams.splice(idx, 1)
      }
    },
    async loadTeamRanking() {
      if (!this.programId) return
      this.teamRankingLoading = true
      try {
        const res = await this.$axios.$get(
          `/dynamic-programs/${this.programId}/team-stats`,
          { params: { group: this.user.group } }
        )
        this.teamRanking = res || []
      } finally {
        this.teamRankingLoading = false
      }
    }
  }
}
</script>
<style></style>
