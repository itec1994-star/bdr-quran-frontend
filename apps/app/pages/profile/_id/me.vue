<template>
  <div class="bg-slate-200 py-6">
    <div class="text-3xl font-bold text-center text-slate-800 mb-4">
      ملفي الشخصي
    </div>

    <div class="container">
      <transition name="fade">
        <misc-cards-placeholder v-if="loading"></misc-cards-placeholder>

        <div v-else>
          <!-- Student Profile Header -->
          <profile-header
            :profile-data="profileData"
            :group-name="groupName"
          />

          <!-- Profile Card Container -->
          <div class="bg-white rounded-xl shadow-lg p-6 mb-4">
            <!-- Ranking Cards -->
            <ranking-cards
              :system-wide-rank="profileData.system_wide_rank"
              :group-rank="profileData.group_rank"
              class="mb-4"
            />

            <!-- Neighboring Students -->
            <neighboring-students
              :previous-system-student="profileData.previous_system_wide_ranked_student"
              :next-system-student="profileData.next_system_wide_ranked_student"
              :previous-group-student="profileData.previous_group_ranked_student"
              :next-group-student="profileData.next_group_ranked_student"
            />

            <!-- Summary Statistics -->
            <student-statistics
              :xp="profileData.xp || 0"
              :coins="profileData.coins"
              :total-repeated-pages="profileData.totalRepeatedPages"
              :old-quran-pages-count="profileData.oldQuranPagesCount"
              :new-quran-pages-count="profileData.newQuranPagesCount"
            />
          </div>

          <!-- Grant Bonus Coins Section (Teachers Only) -->
          <grant-bonus-section
            v-if="canRedeemCoins"
            :student-id="studentId"
            :current-coins="profileData.coins"
            @success="handleCoinsUpdate"
          />

          <!-- Redeem Coins Section (Teachers Only) -->
          <redeem-coins-section
            v-if="canRedeemCoins"
            :student-id="studentId"
            :current-coins="profileData.coins"
            @success="handleCoinsUpdate"
          />

          <!-- Repeat Records by Surah -->
          <repeat-records-list :records="profileData.repeatRecordsBySurah" />
        </div>
      </transition>
    </div>


  </div>
</template>

<script>
import ProfileHeader from '~/components/Profile/ProfileHeader.vue';
import RankingCards from '~/components/Profile/RankingCards.vue';
import NeighboringStudents from '~/components/Profile/NeighboringStudents.vue';
import StudentStatistics from '~/components/Profile/StudentStatistics.vue';
import GrantBonusSection from '~/components/Profile/GrantBonusSection.vue';
import RedeemCoinsSection from '~/components/Profile/RedeemCoinsSection.vue';
import RepeatRecordsList from '~/components/Profile/RepeatRecordsList.vue';

export default {
  components: {
    ProfileHeader,
    RankingCards,
    NeighboringStudents,
    StudentStatistics,
    GrantBonusSection,
    RedeemCoinsSection,
    RepeatRecordsList,
  },

  data: () => ({
    loading: false,
    profileData: {},
  }),

  async fetch() {
    this.loading = true;

    try {
      // Get student ID from route params
      const studentId = this.$route.params.id;

      // Fetch profile data from the API
      this.profileData = await this.$axios.$get(`/student/${studentId}/profile`);
    } catch (error) {
      console.error("Error fetching profile data:", error);
      this.$store.commit(
        "SHOW_ERROR_MESSAGE",
        "حدث خطأ أثناء تحميل البيانات"
      );
    }

    this.loading = false;
  },

  validate({ params }) {
    return !!params.id;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    studentId() {
      return this.$route.params.id;
    },

    groupName() {
      const groups = this.$store.state.group.groups;
      const group = groups.find((g) => g.name === this.profileData.group);
      return group ? group.slug : this.profileData.group;
    },

    // Check if current user is a teacher
    canRedeemCoins() {
      return this.$canAddRecord();
    },
  },

  methods: {
    async handleCoinsUpdate() {
      // Refresh profile data after coins update
      await this.$fetch();
    },
  },
};
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>

