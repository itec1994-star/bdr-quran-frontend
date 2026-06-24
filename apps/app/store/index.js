import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  snackbar: false,
  snackType: "",
  message: "",

  user: {
    points: {},
    achievements: {},
  },

  permissions: [],
  _initializing: false,
  isCircleTeacher: false,
  circleTeacherGroups: [],
});

export const getters = {
  getField,
  permissions: (state) => state.permissions.join("|"),

  hasPermission: (state) => (permission) =>
    state.permissions.includes(permission),

  newPagesGoal: (state) => state.user?.ramadan_properties?.new_pages_goal,

  tikrarPagesGoal: (state) => state.user?.ramadan_properties?.tikrar_pages_goal,
};

export const mutations = {
  updateField,

  SHOW_SUCCESS_MESSAGE: (state, message) => {
    state.snackbar = true;
    state.snackType = "success";

    state.message = message;
  },

  SHOW_ERROR_MESSAGE: (state, message) => {
    state.snackbar = true;
    state.snackType = "error";

    state.message = message;
  },

  SET_USER: (state, payload) => {
    state.user = payload;
  },

  SET_PERMISSIONS: (state, payload) => {
    state.permissions = (payload || []).map((permission) => permission.name);
  },

  SET_INITIALIZING: (state, value) => {
    state._initializing = value;
  },
  SET_IS_CIRCLE_TEACHER: (state, value) => {
    state.isCircleTeacher = !!value;
  },
  SET_CIRCLE_TEACHER_GROUPS: (state, groups) => {
    state.circleTeacherGroups = groups || [];
  },
};

export const actions = {
  async nuxtServerInit(ctx, { redirect, route }) {
    // Skip authentication on login page to prevent redirect loops
    if (route.path === "/login") {
      return;
    }

    const payload = { redirect, route };

    const authenticated = await ctx.dispatch("authenticate", payload);

    if (!authenticated) {
      return;
    }

    await ctx.dispatch("init");
  },

  async authenticate(ctx, { redirect, route }) {
    // get token from cookies
    const token = this.$cookies.get("__token__");

    // if no token => redirect to login
    if (!token) {
      if (route && route.path !== "/login") {
        redirect("/login");
      }
      return false;
    }

    this.$axios.setToken(token, "Bearer");

    // get user from cookies
    let user = this.$cookies.get("user");

    if (!user) {
      if (route && route.path !== "/login") {
        redirect("/login");
      }
      return false;
    }

    // get user permissions with timeout protection
    try {
      // Add timeout to prevent hanging requests
      const userPromise = this.$axios.$get(`/students/${user.id}`);
      const permissionsPromise = this.$axios.$get(
        `/students/${user.id}/permissions`
      );

      // Set a 10 second timeout for both requests
      const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Authentication timeout")), 10000)
      );

      const [updatedUser, permissions] = await Promise.race([
        Promise.all([userPromise, permissionsPromise]),
        timeout,
      ]);

      ctx.commit("SET_USER", updatedUser);
      ctx.commit("SET_PERMISSIONS", permissions);
    } catch (error) {
      // Clear cookies on authentication failure
      this.$cookies.remove("__token__");
      this.$cookies.remove("user");
      // Only redirect if not already on login page
      if (route && route.path !== "/login") {
        redirect("/login");
      }
      return false;
    }

    return true;
  },

  async init(ctx) {
    // Prevent multiple simultaneous init calls
    if (ctx.state._initializing) {
      return;
    }

    ctx.commit("SET_INITIALIZING", true);

    try {
      await Promise.all([
        ctx.dispatch("group/list", null, { root: true }),
        ctx.dispatch("surah/list", null, { root: true }),
      ]);
    } catch (error) {
      console.error("Init error:", error.message);
    } finally {
      ctx.commit("SET_INITIALIZING", false);
    }
  },
  async checkCircleTeacher(ctx) {
    try {
      const profileUser = ctx.state.user;
      const teachingGroups = profileUser?.teaching_groups || [];

      const circleGroups = teachingGroups.filter((g) => {
        const role = (g.pivot?.role || "").replace(/\s+/g, "");
        return /(استاذ|أستاذ).?حلقة|CircleTeacher|circle_teacher/i.test(role);
      });

      const isCT = circleGroups.length > 0;

      ctx.commit("SET_IS_CIRCLE_TEACHER", isCT);
      ctx.commit("SET_CIRCLE_TEACHER_GROUPS", circleGroups);

      return isCT;
    } catch (e) {
      console.error(e);
      ctx.commit("SET_IS_CIRCLE_TEACHER", false);
      ctx.commit("SET_CIRCLE_TEACHER_GROUPS", []);
      return false;
    }
  },
  async checkCircleTeacherForGroup(ctx, groupName) {
    // Legacy support or specific group check if needed,
    // but now we rely on the user object's teaching_groups mainly.
    // For backward compatibility or specific group checks:
    return ctx.dispatch("checkCircleTeacher");
  },
};
