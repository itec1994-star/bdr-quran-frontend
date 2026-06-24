import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  students: [],
  studentsLookup: [],
});

export const getters = {
  getField,
};

export const mutations = {
  updateField,

  SET_STUDENT_LIST: (state, value) => (state.students = value),

  SET_STUDENT_LOOKUP: (state, value) => (state.studentsLookup = value),
};

export const actions = {
  async lookup(ctx, group) {
    try {
      const data = await this.$axios.$get(`/students/lookup`, {
        params: { group },
      });

      ctx.commit("SET_STUDENT_LOOKUP", data);
    } catch (err) {}
  },

  async list(ctx, group) {
    try {
      const data = await this.$axios.$get(`/students`, {
        params: { group },
      });

      ctx.commit("SET_STUDENT_LIST", data);
    } catch (err) {}
  },

  async studentsWithRepeats(ctx, group) {
    try {
      const data = await this.$axios.$get(`/repeats`, {
        params: { group },
      });

      return data;
    } catch (err) {}
  },
};
