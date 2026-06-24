import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  students: [],
  programs: {
    average: 0,
    list: [],
  },
});

export const getters = {
  getField,
};

export const mutations = {
  updateField,

  SET_STUDENT_LIST: (state, value) => (state.students = value),

  SET_STUDENT_SILA_PROGRAMS: (state, value) => (state.programs = value),
};

export const actions = {
  async students(ctx, group) {
    try {
      const data = await this.$axios.$get(`/sila-programs`, {
        params: {
          group,
          from: "2024-09-01",
          to: new Date().toISOString().substring(0, 10),
        },
      });

      ctx.commit("SET_STUDENT_LIST", data);
    } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `/sila-programs/by-student/${studentId}`,
        {
          params: {},
        }
      );

      ctx.commit("SET_STUDENT_SILA_PROGRAMS", data);
    } catch (err) {
      console.log(err);
    }
  },

  async get(ctx, id) {
    try {
      const data = await this.$axios.$get(`/sila-programs/${id}`);

      ctx.commit("SET_STUDENT_SALAH_NABI", data);
    } catch (err) {}
  },

  async create(ctx, data) {
    await this.$axios.$post(`sila-programs/`, data);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تمت الإضافة بنجاح", { root: true });
  },

  async update(ctx, { id, data }) {
    await this.$axios.$put(`sila-programs/${id}`, data);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم التعديل بنجاح", { root: true });
  },

  async delete(ctx, id) {
    await this.$axios.$delete(`sila-programs/${id}`);

    ctx.commit("SHOW_SUCCESS_MESSAGE", `تم الحذف بنجاح`, { root: true });
  },
};
