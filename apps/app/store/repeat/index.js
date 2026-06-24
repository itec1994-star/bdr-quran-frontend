import { orderBy, merge } from "lodash";
import { getField, updateField } from "vuex-map-fields";

const defaultRepeat = {
  id: -1,
  name: "",
  last_repeat: new Date().toISOString().substring(0, 10),
  mark: "",
  repeats: 1,
  method: "",
  notes: "",
  status: "accepted",
};

export const state = () => ({
  allRepeats: [],

  repeat: { ...defaultRepeat },

  sortBy: "surah_index",
});

export const getters = {
  getField,

  draft: (state) =>
    state.allRepeats.filter((item) => item.last_status === "draft"),

  nonDraft: (state) =>
    state.allRepeats.filter((item) => item.last_status !== "draft"),

  sortedRepeats: (state, getters) => {
    const startDate = new Date("2023-06-01");
    const priority = (repeat) => {
      const date = new Date(repeat.last_repeat);
      const isFrozen = repeat.color === "gray" || repeat.status === "FROZEN";
      const isSeventh = !isFrozen && repeat.repeats < 7 && date >= startDate;
      if (isSeventh) return 0;
      if (repeat.color === "error") return 1;
      if (repeat.color === "warning") return 2;
      return 3;
    };

    return orderBy(getters.nonDraft, [priority, state.sortBy], ["asc", "asc"]);
  },

  repeats: (state, getters) =>
    getters.sortedRepeats.filter((repeat) => repeat.repeats < 41),

  makhzon: (state, getters) =>
    getters.sortedRepeats.filter((repeat) => repeat.repeats >= 41),

  hasBlackRepeats: (state) =>
    state.allRepeats.some((repeat) => repeat.color === "black"),

  hasRedRepeats: (state) =>
    state.allRepeats.some((repeat) => repeat.color === "error"),

  hasSeventh: (state) =>
    state.allRepeats.some((repeat) => {
      // check if repeat.last_repeat >= 01-06-2023
      const date = new Date(repeat.last_repeat);
      const startDate = new Date("2023-06-01");

      const isFrozen = repeat.color === "gray" || repeat.status === "FROZEN";
      return !isFrozen && repeat.repeats < 7 && date >= startDate;
    }),

  redRepeatsCount: (state) =>
    state.allRepeats.filter((repeat) => repeat.color === "error").length,

  activeCardCount: (state) =>
    state.allRepeats.filter((repeat) => repeat.color !== "gray").length,

  redRepeatPercentage: (state, getters) =>
    Math.round((getters.redRepeatsCount / getters.activeCardCount) * 100),

  greyRepeatsCount: (state) =>
    state.allRepeats.filter((repeat) => repeat.color === "gray").length,

  redRestrictionPercentage: (state) => {
    const total = state.allRepeats.length;
    if (total === 0) return 0;
    const red = state.allRepeats.filter((r) => r.color === "error").length;
    return Math.round((red / total) * 100);
  },

  isRestricted: (state, getters) => getters.redRestrictionPercentage > 25,

  repeatData: (state, getters) => ({
    id:
      state.allRepeats.find((repeat) => repeat.name === state.repeat.name)
        ?.id || -1,
    name: state.repeat.name,
    mark: state.repeat.mark,
    notes: state.repeat.notes,
    repeats: state.repeat.repeats || 1,
    method: state.repeat.method.value || "l",
    status: state.repeat.status || "accepted",
    last_repeat: new Date(state.repeat.last_repeat)
      .toISOString()
      .substring(0, 10),
  }),
};

export const mutations = {
  updateField,

  SET_REPEAT_LIST: (state, value) => (state.allRepeats = value),

  RESET_REPEAT: (state) => (state.repeat = { ...defaultRepeat }),

  SET_REPEAT: (state, value) =>
    (state.repeat = merge({ ...defaultRepeat }, value)),
};

export const actions = {
  async list(ctx, studentId) {
    const userId = studentId || ctx.rootState.user?.id;

    const data = await this.$axios.$get(`students/${userId}/repeats`);

    ctx.commit("SET_REPEAT_LIST", data);

    return data;
  },

  async add(ctx, studentId) {
    const userId = studentId || ctx.rootState.user?.id;

    try {
      await this.$axios.$post(`/students/${userId}/repeat-records`, [
        ctx.getters.repeatData,
      ]);

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم إضافة التكرار بنجاح", {
        root: true,
      });

      ctx.dispatch("list", userId);
    } catch (err) {
      console.log(err);
    }
  },

  async get(ctx, repeatRecordId) {
    // try {
    //   const data = await this.$axios.$get(`/repeat-records/${repeatRecordId}`);
    //   ctx.commit("SET_STUDENT", data);
    //   return data;
    // } catch (err) {}
  },
};
