import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  students: [],

  studentSalahNabi: {
    formed: 0,
    normal: 0,
    list: [],
    formed_details: [],
  },
});

export const getters = {
  getField,

  total: (state) =>
    Number(state.studentSalahNabi.normal) +
    Number(state.studentSalahNabi.formed),

  formed_details: (state) =>
    // return a copy of state.studentSalahNabi.formed_details sorted by quantity desc
    state.studentSalahNabi.formed_details
      .slice()
      .sort((a, b) => Number(b.quantity) - Number(a.quantity)),

  formedLabels: (state, getters) =>
    getters.formed_details.map((item) => item.form),

  formedValues: (state, getters) =>
    getters.formed_details.map((item) => Number(item.quantity)),
};

export const mutations = {
  updateField,

  SET_STUDENT_LIST: (state, value) => (state.students = value),

  SET_STUDENT_SALAH_NABI: (state, value) => (state.studentSalahNabi = value),
};

export const actions = {
  async students(ctx, group) {
    try {
      const data = await this.$axios.$get(`/salah-nabi`, {
        params: { group },
      });

      ctx.commit("SET_STUDENT_LIST", data);
    } catch (err) {}
  },

  async greenHearts(ctx, group) {
    try {
      const data = await this.$axios.$get(`/salah-nabi/green-hearts`, {
        params: { group },
      });

      ctx.commit("SET_STUDENT_LIST", data);
    } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$get(`/salah-nabi/${studentId}`);

      ctx.commit("SET_STUDENT_SALAH_NABI", data);
    } catch (err) {
      console.log(err);
    }
  },

  async get(ctx, id) {
    try {
      const data = await this.$axios.$get(`/salah-nabi/${id}`);

      ctx.commit("SET_STUDENT_SALAH_NABI", data);
    } catch (err) {}
  },

  async create(ctx, data) {
    await this.$axios.$post(`salah-nabi/`, data);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تمت الإضافة بنجاح", { root: true });
  },

  async update(ctx, { id, data }) {
    await this.$axios.$put(`salah-nabi/${id}`, data);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم التعديل بنجاح", { root: true });
  },

  async delete(ctx, id) {
    await this.$axios.$delete(`salah-nabi/${id}`);

    ctx.commit("SHOW_SUCCESS_MESSAGE", `تم الحذف بنجاح`, { root: true });
  },
};
