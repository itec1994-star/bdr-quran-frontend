import { merge } from "lodash";
import { getField, updateField } from "vuex-map-fields";

const defaultRepeatRecord = {
  name: "",
  date: new Date().toISOString().substring(0, 10),
  mark: "",
  repeats: 1,
  method: "",
  notes: "",
};

export const state = () => ({
  repeatRecords: [],

  repeatRecord: { ...defaultRepeatRecord },

  surahId: null,
});

export const getters = {
  getField,

  repeatRecordData: (state) => ({
    repeat_id: state.repeatRecord.repeat_id,
    name: state.repeatRecord.name,
    mark: state.repeatRecord.mark,
    notes: state.repeatRecord.notes,
    repeats: state.repeatRecord.repeats || 1,
    method: state.repeatRecord.method || "l",
    date: new Date(state.repeatRecord.date).toISOString().substring(0, 10),
    status: state.repeatRecord.status || undefined,
    type: state.repeatRecord.type || undefined,
  }),
};

export const mutations = {
  updateField,

  SET_REPEAT_RECORD_LIST: (state, value) => {
    state.repeatRecords = value.sort((a, b) => {
      return (
        new Date(b.date) - new Date(a.date) ||
        new Date(b.created_at) - new Date(a.created_at)
      );
    });
  },

  RESET_REPEAT_RECORD: (state) =>
    (state.repeatRecord = { ...defaultRepeatRecord }),

  SET_REPEAT_RECORD: (state, value) =>
    (state.repeatRecord = merge({ ...defaultRepeatRecord }, value)),
};

export const actions = {
  async list(ctx) {
    const userId = ctx.rootState.user?.id;
    const surahId = ctx.state.surahId;

    const data = await this.$axios.$get(
      `students/${userId}/repeats/${surahId}`
    );

    ctx.commit("SET_REPEAT_RECORD_LIST", data);

    return data;
  },

  async get(ctx, repeatRecordId) {
    // try {
    //   const data = await this.$axios.$get(`/repeat-records/${repeatRecordId}`);
    //   ctx.commit("SET_STUDENT", data);
    //   return data;
    // } catch (err) {}
  },

  async update(ctx) {
    try {
      const id = ctx.state.repeatRecord.id;

      await this.$axios.$put(
        `/repeat-records/${id}`,
        ctx.getters.repeatRecordData
      );

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل التكرار بنجاح", {
        root: true,
      });
      ctx.dispatch("list");
    } catch (err) {
      console.log(err);
    }
  },

  async updateStatus(ctx, { record, status }) {
    try {
      await this.$axios.$put(`/repeat-records/${record.id}`, {
        ...record,
        status,
      });

      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل الحالة بنجاح", {
        root: true,
      });
    } catch (err) {
      console.log(err);
    }
  },

  async delete(ctx) {
    try {
      const id = ctx.state.repeatRecord.id;

      await this.$axios.$delete(`/repeat-records/${id}`);
      // show toaster message
      ctx.commit("SHOW_SUCCESS_MESSAGE", "تم حذف التكرار بنجاح", {
        root: true,
      });

      ctx.dispatch("list");
    } catch (err) {}
  },
};
