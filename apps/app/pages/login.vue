<template>
  <div class="flex-grow mx-6">
    <div class="bg-white rounded-lg px-6 py-8">
      <div class="text-3xl font-bold text-center mb-6">تسجيل الدخول</div>
      <form @submit.prevent="submitForm">
        <div class="text-slate-500">المجموعة</div>

        <tailwind-select
          v-model="group"
          placeholder="اختر المجموعة"
          :options="groups"
          label="slug"
          class="mb-8"
        >
        </tailwind-select>

        <div class="text-slate-500">اسم المستخدم</div>

        <tailwind-select
          v-model="user"
          placeholder="اختر اسم الطالب"
          :options="students"
          :loading="loading"
          label="name"
          class="mb-8"
        >
        </tailwind-select>

        <div class="text-slate-500">كلمة المرور</div>

        <tailwind-input
          v-model="password"
          type="password"
          placeholder="ادخل كلمة المرور"
        />

        <button
          type="submit"
          :disabled="loading"
          :class="loading && 'opacity-50'"
          class="block bg-primary rounded-xl shadow-xl w-full py-4"
          @click="submitForm"
        >
          <span class="text-center text-white text-lg"> تسجيل الدخول </span>
        </button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  auth: false,

  layout: "AuthLayout",

  data: () => ({
    loading: true,

    group: "",
    user: "",
    password: "",
  }),

  // Use mounted() instead of fetch() to prevent server-side execution
  // which was causing infinite loops
  async mounted() {
    this.loading = true;
    await this.$store.dispatch("group/list");
    this.loading = false;
  },

  head() {
    return {
      title: "تسجيل الدخول",
    };
  },

  computed: {
    groups() {
      return this.$store.state.group.groups;
    },

    students() {
      return this.$store.state.student.studentsLookup;
    },
  },

  watch: {
    group(newGroup, oldGroup) {
      // Prevent unnecessary API calls
      if (!newGroup || !newGroup.name || newGroup === oldGroup) {
        return;
      }

      const groupName = newGroup.name;
      this.fetchStudents(groupName);
    },
  },

  methods: {
    async fetchStudents(groupName) {
      if (!groupName || this.loading) {
        return;
      }

      this.loading = true;

      try {
        await this.$store.dispatch("student/lookup", groupName);
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        this.loading = false;
      }
    },

    async submitForm() {
      this.loading = true;

      try {
        const data = {
          username: this.user.name,
          group: this.user.group,
          password: this.password,
        };

        const { token, user } = await this.$axios.$post("login", data);

        const yearAfterToday = new Date();
        yearAfterToday.setFullYear(yearAfterToday.getFullYear() + 1);

        this.$cookies.set("__token__", token, {
          expires: yearAfterToday,
        });

        this.$cookies.set("user", user, {
          expires: yearAfterToday,
        });

        await this.$store.dispatch("authenticate", {
          redirect: this.$router.push,
          route: this.$route,
        });

        await this.$router.push("/");
      } catch (error) {
        console.error("Login error:", error);
      }
      this.loading = false;
    },
  },
};
</script>

<style></style>
