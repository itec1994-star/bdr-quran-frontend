import { getField, updateField } from "vuex-map-fields";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(timezone);
dayjs.extend(utc);

export const state = () => ({
  sessions: [],
  session: {},

  activeTab: "day",
});

export const getters = {
  getField,

  sessionGroups: (state) =>
    state.sessions.map((session) => session.group) || [],

  sessionIdForGroup: (state) => (group) => {
    return state.sessions.find((session) => session.group === group)?.id;
  },

  sessionTime: (state) => state.session?.remaining_seconds || 0,

  sessionStatus: (state) => state.session.status,

  sessionEnded: (state) => state.session?.status === "ended",

  sessionPaused: (state) => state.session?.status === "paused",

  newPages: (state) => state.session.result?.new_pages,

  repeatPages: (state) => state.session.result?.repeat_pages,

  seventhCornerPages: (state) => state.session.result?.seventh_corner,

  topNew: (state) => state.session.result?.top_new,

  topNewIjaza: (state) => state.session.result?.top_new_ijaza,

  topRepeat: (state) => state.session.result?.top_repeat,

  seventhCorner: (state) => state.session.result?.top_seventh_corner,

  zero: (state) => state.session.result?.zero,

  HifzLog: (state) => state.session.logs?.hifz || [],

  repeatLog: (state) => state.session.logs?.repeats || [],

  allLog: (state, getters) => {
    // combine hifz and repeat logs and sort by updated_at desc
    return [...getters.HifzLog, ...getters.repeatLog].sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );
  },

  studentsCount: (state) => state.session.students?.length,

  recordsCount: (state) =>
    state.session.logs?.hifz?.length + state.session.logs?.repeats?.length,
};

export const mutations = {
  updateField,

  SET_SESSION_LIST: (state, value) => (state.sessions = value),

  SET_SESSION: (state, value) => (state.session = value),

  // Optimistic update for session status
  SET_SESSION_STATUS: (state, status) => {
    if (state.session) {
      state.session = { ...state.session, status };
    }
  },
};

export const actions = {
  async list(ctx) {
    try {
      const res = await this.$axios.$get(`/sessions`);

      ctx.commit("SET_SESSION_LIST", res);
    } catch (err) {}
  },

  async create(ctx, payload) {
    return await this.$axios.$post(`/sessions`, payload);
  },

  async get(ctx, sessionId) {
    let res = await this.$axios.$get(`/sessions/${sessionId}`);

    if (res.status === "ended" && ctx.state.activeTab === "day") {
      const group = res.group;

      const date = new Date(res.start_date).toISOString().substring(0, 10);

      await ctx.dispatch("summary", { group, date });
    } else {
      ctx.commit("SET_SESSION", res);
    }

    return;
  },

  async summary(ctx, { group, date }) {
    const res = await this.$axios.$get(`/sessions/summary/${group}`, {
      params: { date },
    });

    ctx.commit("SET_SESSION", res);

    return;
  },

  async update(ctx, payload) {
    const sessionId = ctx.state.session.id;
    try {
      await this.$axios.$put(`/sessions/${sessionId}`, payload);

      ctx.dispatch("get", sessionId);
    } catch (err) {}
  },

  async pause(ctx) {
    const sessionId = ctx.state.session.id;
    const currentStatus = ctx.state.session.status;

    if (currentStatus !== "active") return;

    ctx.commit("SET_SESSION_STATUS", "paused");

    try {
      await this.$axios.$put(`/sessions/${sessionId}/`, { status: "paused" });
      ctx.dispatch("get", sessionId);
    } catch (err) {
      ctx.commit("SET_SESSION_STATUS", currentStatus);
    }
  },

  async resume(ctx) {
    const sessionId = ctx.state.session.id;
    const currentStatus = ctx.state.session.status;

    if (currentStatus !== "paused") return;

    ctx.commit("SET_SESSION_STATUS", "active");

    try {
      await this.$axios.$put(`/sessions/${sessionId}/`, { status: "active" });
      ctx.dispatch("get", sessionId);
    } catch (err) {
      ctx.commit("SET_SESSION_STATUS", currentStatus);
    }
  },

  async end(ctx) {
    const sessionId = ctx.state.session.id;

    // Guard: only end if not already ended
    if (ctx.state.session.status === "ended") return;

    // Optimistic update - immediately marks session as ended
    // This removes the Countdown component from DOM, preventing further events
    ctx.commit("SET_SESSION_STATUS", "ended");

    try {
      await this.$axios.$put(`/sessions/${sessionId}/`, { status: "ended" });
      ctx.dispatch("get", sessionId);
    } catch (err) {
      // Don't revert - session should stay ended from user's perspective
      console.error("Failed to sync session end to backend:", err);
    }
  },

  async addTime(ctx, duration) {
    const session = ctx.state.session;

    if (session.status === "ended") return;

    try {
      await this.$axios.$put(`/sessions/${session.id}/`, {
        status: session.status,
        duration: duration,
      });
      ctx.dispatch("get", session.id);
    } catch (err) {}
  },
};
