import Vue from "vue";
import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  assigned: [],
  program: { id: null, name: "", fields: [] },
  submission: { date: undefined, selections: {} },
});

export const getters = {
  getField,
};

export const mutations = {
  updateField,
  SET_ASSIGNED: (state, value) => (state.assigned = value),
  SET_PROGRAM: (state, value) => (state.program = value),
  RESET_SUBMISSION: (state) =>
    (state.submission = {
      date: new Date().toISOString().substring(0, 10),
      selections: {},
    }),
  SET_SELECTION: (state, { fieldIndex, choiceIndex }) => {
    Vue.set(state.submission.selections, fieldIndex, choiceIndex);
  },
  TOGGLE_MULTI_SELECTION: (state, { fieldIndex, choiceIndex }) => {
    const current = state.submission.selections[fieldIndex];
    const arr = Array.isArray(current) ? [...current] : [];
    const idx = arr.indexOf(choiceIndex);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(choiceIndex);
    Vue.set(state.submission.selections, fieldIndex, arr);
  },
};

export const actions = {
  async listAssigned(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `/students/${studentId}/dynamic-programs`
      );
      ctx.commit("SET_ASSIGNED", data);
    } catch (err) {}
  },
  async get(ctx, id) {
    try {
      const data = await this.$axios.$get(`/dynamic-programs/${id}`);
      ctx.commit("SET_PROGRAM", data);
      ctx.commit("RESET_SUBMISSION");
      return data;
    } catch (err) {}
  },
  async submit(ctx, { studentId, date }) {
    try {
      const body = {
        date,
        selections: ctx.state.submission.selections,
      };
      await this.$axios.$post(
        `/students/${studentId}/dynamic-programs/${ctx.state.program.id}/submit`,
        body
      );
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم إرسال البرنامج بنجاح", {
        root: true,
      });
    } catch (err) {}
  },
  async getTodaySubmission(ctx, { studentId, programId }) {
    try {
      const data = await this.$axios.$get(
        `/students/${studentId}/dynamic-programs/${programId}/today`
      );
      if (data && data.selections) {
        ctx.commit("updateField", {
          path: "submission.selections",
          value: data.selections,
        });
        ctx.commit("updateField", {
          path: "submission.date",
          value: data.date,
        });
      }
      return data;
    } catch (err) {}
  },
  async studentStats(ctx, { studentId, programId }) {
    try {
      const data = await this.$axios.$get(
        `/students/${studentId}/dynamic-programs/${programId}/stats`
      );
      return data;
    } catch (err) {}
  },
};
