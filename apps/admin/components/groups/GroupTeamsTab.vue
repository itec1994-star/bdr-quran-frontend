<template>
  <div>
    <div class="d-flex mb-4">
      <v-text-field
        v-model="teamName"
        dense
        filled
        hide-details
        :placeholder="editingTeamId ? 'تعديل اسم الفريق' : 'اسم الفريق الجديد'"
        class="mw-300px me-4"
        @keyup.enter="saveTeam"
      />
      <c-btn color="primary" :disabled="!teamName" :loading="loading" @click="saveTeam">
        {{ editingTeamId ? 'تعديل' : 'إنشاء فريق' }}
      </c-btn>
      <c-btn v-if="editingTeamId" class="ms-2" @click="cancelEdit">
        إلغاء
      </c-btn>
    </div>

    <div v-for="team in teams" :key="team.id" class="mb-4">
      <v-card outlined>
        <v-card-title class="d-flex align-center py-2">
          <span>{{ team.name }}</span>
          <v-chip small class="ms-2">{{ team.students_count }} عضو</v-chip>
          <v-spacer />
          <v-btn icon small @click="startEdit(team)">
            <v-icon small>mdi-pencil-outline</v-icon>
          </v-btn>
          <v-btn icon small @click="deleteTeam(team)">
            <v-icon small color="error">mdi-delete-outline</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <div class="d-flex flex-wrap mb-2">
            <v-chip
              v-for="student in teamMembers(team.id)"
              :key="student.id"
              close
              small
              class="ma-1"
              @click:close="removeMember(team.id, student.id)"
            >
              {{ student.name }}
            </v-chip>
            <span v-if="!teamMembers(team.id).length" class="text-body-2 grey--text">
              لا يوجد أعضاء
            </span>
          </div>
          <v-autocomplete
            v-model="addStudentSelection[team.id]"
            :items="unassignedStudentOptions"
            dense
            filled
            hide-details
            placeholder="إضافة طالب"
            class="mw-300px"
            @change="addMember(team.id)"
          />
        </v-card-text>
      </v-card>
    </div>

    <div v-if="!teams.length" class="text-body-2 grey--text text-center pa-4">
      لا يوجد فرق بعد
    </div>
  </div>
</template>

<script>
export default {
  props: {
    groupId: { type: [Number, String], default: null },
    students: { type: Array, default: () => [] }
  },

  data() {
    return {
      loading: false,
      teamName: '',
      editingTeamId: null,
      addStudentSelection: {}
    }
  },

  computed: {
    teams() {
      return this.$store.state.group.teams
    },
    unassignedStudentOptions() {
      return this.students
        .filter((s) => !s.team_id)
        .map((s) => ({ text: s.name, value: s.id }))
    }
  },

  methods: {
    teamMembers(teamId) {
      return this.students.filter((s) => s.team_id === teamId)
    },

    startEdit(team) {
      this.editingTeamId = team.id
      this.teamName = team.name
    },

    cancelEdit() {
      this.editingTeamId = null
      this.teamName = ''
    },

    async saveTeam() {
      if (!this.teamName) return
      this.loading = true
      try {
        if (this.editingTeamId) {
          await this.$store.dispatch('group/updateTeam', {
            teamId: this.editingTeamId,
            name: this.teamName
          })
          this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل الفريق بنجاح')
        } else {
          await this.$store.dispatch('group/createTeam', this.teamName)
          this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تم إنشاء الفريق بنجاح')
        }
        this.teamName = ''
        this.editingTeamId = null
      } finally {
        this.loading = false
      }
    },

    async deleteTeam(team) {
      const confirm = window.prompt('لحذف الفريق اكتب DELETE ثم اضغط موافق:')
      if (!confirm || confirm.trim().toUpperCase() !== 'DELETE') return
      this.loading = true
      try {
        await this.$store.dispatch('group/deleteTeam', team.id)
        this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف الفريق بنجاح')
      } finally {
        this.loading = false
      }
    },

    async addMember(teamId) {
      const studentId = this.addStudentSelection[teamId]
      if (!studentId) return
      await this.$store.dispatch('group/assignStudentsToTeam', {
        teamId,
        studentIds: [studentId]
      })
      this.$set(this.addStudentSelection, teamId, null)
    },

    async removeMember(teamId, studentId) {
      await this.$store.dispatch('group/removeStudentsFromTeam', {
        teamId,
        studentIds: [studentId]
      })
    }
  }
}
</script>
