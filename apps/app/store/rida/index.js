import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  categories: [],
  program: {},
  studentData: {},
});

export const getters = {
  getField,

  positiveCategories: (state) =>
    state.categories.map((category) => ({
      ...category,
      reda_items: category.reda_items.filter((item) => !item.is_negative),
      reda_sub_category: category.reda_sub_category
        .map((subCategory) => ({
          ...subCategory,
          reda_items: subCategory.reda_items.filter(
            (item) => !item.is_negative
          ),
        }))
        .filter((subCategory) => subCategory.reda_items.length > 0),
    })) || [],

  negativeCategories: (state) =>
    state.categories.map((category) => ({
      ...category,
      reda_items: category.reda_items.filter((item) => item.is_negative),
      reda_sub_category: category.reda_sub_category
        .map((subCategory) => ({
          ...subCategory,
          reda_items: subCategory.reda_items.filter((item) => item.is_negative),
        }))
        .filter((subCategory) => subCategory.reda_items.length > 0),
    })) || [],
};

export const mutations = {
  updateField,

  SET_CATEGORIES: (state, value) => (state.categories = value),

  SET_STUDENT_DATA: (state, value) => (state.studentData = value),

  SET_PROGRAM: (state, value) => (state.program = value),
};

export const actions = {
  async categories(ctx) {
    try {
      const categories = await this.$axios.$get(`/reda-categories`);

      ctx.commit("SET_CATEGORIES", categories);
    } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$post(`/students/${studentId}/reda-info`);

      ctx.commit("SET_STUDENT_DATA", data);
    } catch (err) {}
  },

  async get(ctx, { date, studentId }) {
    const res = await this.$axios.$post(`/students/${studentId}/reda-info`, {
      startDate: date,
      endDate: date,
    });

    if (res.reda_records[0]) {
      ctx.commit("SET_PROGRAM", res.reda_records[0]);
    }

    return res;
  },

  async create(ctx, { date, data }) {
    const res = await this.$axios.$post(`/reda-records/date/${date}`, data);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم الإضافة بنجاح", {
      root: true,
    });

    return res;
  },

  async update(ctx, { date, data }) {
    const res = await this.$axios.$put(`/reda-records/date/${date}`, data);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم التعديل بنجاح", {
      root: true,
    });

    return res;
  },

  async delete(ctx, date) {
    await this.$axios.$delete(`/reda-records/date/${date}`);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم الحذف بنجاح", {
      root: true,
    });
  },
};
