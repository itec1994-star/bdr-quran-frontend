import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  promises: [],
  currentPromise: {
    content: "",
    start_date: new Date().toISOString().split("T")[0],
  },
  checkedItems: [],
});

export const getters = {
  getField,
};

export const mutations = {
  updateField,

  SET_PROMISE_LIST: (state, value) => (state.promises = value),
  SET_CURRENT_PROMISE: (state, value) => (state.currentPromise = value),
  SET_CHECKED_ITEMS: (state, value) => (state.checkedItems = value),
  RESET_CURRENT_PROMISE: (state) => {
    state.currentPromise = {
      content: "",
      start_date: new Date().toISOString().split("T")[0],
    };
  },
};

export const actions = {
  async list({ commit }, studentId) {
    try {
      const data = await this.$axios.$get(`/students/${studentId}/promises`);
      commit("SET_PROMISE_LIST", data);
    } catch (err) {
      console.error(err);
    }
  },

  async listCheckedItems({ commit }, { studentId, promiseId }) {
    try {
      const response = await this.$axios.get(
        `/students/${studentId}/promises/${promiseId}/done`
      );
      commit("SET_CHECKED_ITEMS", response.data);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async create({ commit, dispatch }, { studentId, data }) {
    try {
      await this.$axios.$post(`/students/${studentId}/promises`, data);
      await dispatch("index", studentId);
      commit("SHOW_SUCCESS_MESSAGE", "تمت الإضافة بنجاح", { root: true });
    } catch (err) {
      console.error(err);
    }
  },

  async get({ commit }, { studentId, promiseId }) {
    try {
      const data = await this.$axios.$get(`/students/${studentId}/promises/${promiseId}`);
      commit("SET_CURRENT_PROMISE", data);
    } catch (err) {
      console.error(err);
    }
  },

  async checkPromise({ dispatch }, { studentId, promiseId, date }) {
    try {
      await this.$axios.$post(`/students/${studentId}/promises/${promiseId}/done`, { date });

      await dispatch("listCheckedItems", { studentId, promiseId });
    } catch (err) {
      console.error(err);
    }
  },

  async uncheckPromise({ dispatch }, { studentId, promiseId, date }) {
    try {
      await this.$axios.$delete(
        `/students/${studentId}/promises/${promiseId}/done`,
        { params: { date } }
      );

      await dispatch("listCheckedItems", { studentId, promiseId });
    } catch (err) {
      console.error(err);
    }
  },

  async update({ commit, dispatch }, { studentId, promiseId, data }) {
    try {
      await this.$axios.$put(`/students/${studentId}/promises/${promiseId}`, data);
      await dispatch("index", studentId);
      commit("SHOW_SUCCESS_MESSAGE", "تم التعديل بنجاح", { root: true });
    } catch (err) {
      console.error(err);
    }
  },

  async destroy({ commit, dispatch }, { studentId, promiseId }) {
    try {
      await this.$axios.$delete(`/students/${studentId}/promises/${promiseId}`);
      await dispatch("index", studentId);
      commit("SHOW_SUCCESS_MESSAGE", "تم الحذف بنجاح", { root: true });
    } catch (err) {
      console.error(err);
    }
  },
};
