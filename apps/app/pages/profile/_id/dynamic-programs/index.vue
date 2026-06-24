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
      <div class="text-xl text-slate-800 font-bold mb-4">البرامج المفعّلة</div>
      <div v-if="loading" class="text-slate-500 mb-4">جاري التحميل...</div>
      <div v-if="!assigned.length" class="text-slate-500">
        لا يوجد برامج مفعّلة لمجموعتك
      </div>
      <div v-for="program in assigned" :key="program.id" class="mb-3">
        <nuxt-link
          :to="`/profile/${user.id}/dynamic-programs/program/${program.id}`"
          class="flex justify-between items-center bg-slate-100 rounded-lg p-4"
        >
          <div class="text-slate-800 font-bold">{{ program.name }}</div>
          <div class="text-slate-500 text-sm">
            {{ (program.fields || []).length }} حقول
          </div>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data: () => ({ loading: false }),
  async fetch() {
    this.loading = true
    const userId = this.$route.params.id
    await this.$store.dispatch('dynamic-program/listAssigned', userId)
    const assigned = this.$store.state['dynamic-program'].assigned || []
    if (assigned.length === 1) {
      this.$router.replace(`/profile/${userId}/dynamic-programs/program/${assigned[0].id}`)
      return
    }
    this.loading = false
  },
  computed: {
    user() {
      return this.$store.state.user || {}
    },
    assigned() {
      return this.$store.state['dynamic-program'].assigned || []
    }
  }
}
</script>
<style></style>
