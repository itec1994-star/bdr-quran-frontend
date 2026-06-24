import { getField, updateField } from "vuex-map-fields";
import { cloneDeep } from "lodash";
const defaultTruth = {
  date: "",
  student_id: undefined,

  tarteel_pages: undefined,
  prep_time: 0,

  online_ini: false,

  prep_hifz_records: [],
  prep_repeat_records: [],

  quranic_prayer_r_number: 0,
  quranic_prayer_pages: 0,
  quranic_prayer_repeat_records: [],

  truth_situations: [],

  truth_lost_time: {
    hours: 0,
    description: "",
  },

  truth_normal_program: {
    faraed: 5,
    sunan: 0,
    mokoth: 0,
    bakarah: 0,
    anaam: 0,
  },
};
export const state = () => ({
  truthList: [],
  stats: {},

  truth: { ...defaultTruth },
});

export const getters = {
  getField,

  truthData: (state) => ({
    date: state.truth.date,
    student_id: state.truth.student_id,

    tarteel_pages: state.truth.tarteel_pages || 0,

    prep_time: state.truth.prep_time || 0,
    prep_hifz_records: state.truth.prep_time
      ? state.truth.prep_hifz_records
          .map((item) => ({
            new_pages: item.new_pages || undefined,
            old_pages: item.old_pages || undefined,
            name: item.name,
            student_id: state.truth.student_id,
            date: new Date(state.truth.date).toISOString().slice(0, 10),
            type: "home",
            status: "draft",
          }))
          .filter((item) => item.name)
      : [],

    prep_repeat_records: state.truth.prep_time
      ? state.truth.prep_repeat_records.map((item) => ({
          id: item.id,
          name: item.name,
          repeats: 1,
          last_repeat: state.truth.date,
          type: "home",
          status: "draft",
          method: "s",
        }))
      : [],

    quranic_prayer_r_number: state.truth.quranic_prayer_r_number || 0,
    quranic_prayer_pages: state.truth.quranic_prayer_pages || undefined,

    quranic_prayer_repeat_records: state.truth.quranic_prayer_r_number
      ? state.truth.quranic_prayer_repeat_records.map((item) => ({
          id: item.id,
          name: item.name,
          repeats: 1,
          last_repeat: state.truth.date,
          type: "home",
          status: "draft",
          method: "s",
        }))
      : [],

    online_ini: state.truth.online_ini,
    truth_situations: state.truth.truth_situations || [],

    truth_lost_time: {
      hours: state.truth.truth_lost_time.hours || 0,
      description: state.truth.truth_lost_time.description || undefined,
    },

    truth_normal_program: {
      faraed: state.truth.truth_normal_program.faraed || 5,
      sunan: state.truth.truth_normal_program.sunan || 0,
      mokoth: state.truth.truth_normal_program.mokoth || 0,
      bakarah: state.truth.truth_normal_program.bakarah || false,
      anaam: state.truth.truth_normal_program.anaam || false,
    },
  }),
};

export const mutations = {
  updateField,

  SET_TRUTH_LIST: (state, { list, stats }) => {
    state.truthList = list;
    state.stats = stats;
  },

  RESET_TRUTH: (state) => (state.truth = cloneDeep(defaultTruth)),

  SET_TRUTH: (state, value) => (state.truth = value),

  ADD_SITUATION: (state) =>
    state.truth.truth_situations.push({
      type: "parents",
      is_positive: true,
      description: "",
      is_corrected: false,
    }),

  REMOVE_SITUATION: (state, index) =>
    state.truth.truth_situations.splice(index, 1),

  ADD_PREP_HIFZ: (state) =>
    state.truth.prep_hifz_records.push({
      new_pages: 0,
      old_pages: 0,
      name: "",
    }),

  REMOVE_PREP_HIFZ: (state, index) =>
    state.truth.prep_hifz_records.splice(index, 1),
};

export const actions = {
  async list(ctx) {
    // try {
    //   const data = await this.$axios.$get(`/programs`);
    //   ctx.commit("SET_PROGRAM_LIST", data);
    // } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `/truth-programs/by-student/${studentId}`
      );

      ctx.commit("SET_TRUTH_LIST", data);
    } catch (err) {}
  },

  async get(ctx, id) {
    const data = await this.$axios.$get(`/truth-programs/${id}`);
    ctx.commit("SET_TRUTH", data);
    return data;
  },

  async create(ctx) {
    await this.$axios.$post(`/truth-programs`, {
      ...ctx.getters.truthData,
    });

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم إضافة برنامج بنجاح", {
      root: true,
    });
  },

  async update(ctx) {
    const id = ctx.state.truth.id;

    await this.$axios.$put(`/truth-programs/${id}`, ctx.getters.truthData);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل البرنامج بنجاح", {
      root: true,
    });
  },

  async delete(ctx, id) {
    await this.$axios.$delete(`/truth-programs/${id}`);
    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم حذف البرنامج بنجاح", {
      root: true,
    });
  },
};
