import { orderBy } from "lodash";
import { getField, updateField } from "vuex-map-fields";

const defaultHifz = {
  student_id: undefined,
  new_pages: undefined,
  old_pages: undefined,
  name: undefined,
  details: undefined,
  date: new Date().toISOString().substring(0, 10),
};

export const state = () => ({
  hifz: { ...defaultHifz },
});

export const getters = {
  getField,
};

export const mutations = {
  updateField,

  SET_HIFZ: (state, value) => (state.hifz = value),

  RESET_HIFZ: (state) => (state.hifz = { ...defaultHifz }),
};

export const actions = {
  async create(ctx) {
    const hifz = [ctx.state.hifz];

    await this.$axios.$post("/quran-records", hifz);

    // show toaster message
    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم إضافة الانتاج بنجاح", {
      root: true,
    });
  },

  async get(ctx, quranRecordId) {
    try {
      const data = await this.$axios.$get(`/quran-records/${quranRecordId}`);

      ctx.commit("SET_HIFZ", data);

      return data;
    } catch (err) {}
  },

  async update(ctx) {
    try {
      const quranRecordId = ctx.state.hifz.id;
      const hifz = ctx.state.hifz;

      await this.$axios.$put(`/quran-records/${quranRecordId}`, hifz);

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل الانتاج بنجاح", {
        root: true,
      });
    } catch (err) {}
  },

  async updateDraft(ctx) {
    try {
      const quranRecordId = ctx.state.hifz.id;
      const hifz = {
        ...ctx.state.hifz,
        date: new Date().toISOString().substring(0, 10),
        status: "accepted",
        type: "home",
      };

      await this.$axios.$patch(`/quran-records/draft/${quranRecordId}`, hifz);

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل الانتاج بنجاح", {
        root: true,
      });
    } catch (err) {}
  },

  async updateStatus(ctx, { record, status }) {
    try {
      await this.$axios.$put(`/quran-records/${record.id}`, {
        ...record,
        status,
        date: new Date().toISOString().substring(0, 10),
      });

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل الحالة بنجاح", {
        root: true,
      });

      ctx.dispatch("list");
    } catch (err) {}
  },

  async delete(ctx, quranRecordId) {
    try {
      await this.$axios.$delete(`/quran-records/${quranRecordId}`);

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم حذف الانتاج بنجاح", {
        root: true,
      });
    } catch (err) {}
  },
};
