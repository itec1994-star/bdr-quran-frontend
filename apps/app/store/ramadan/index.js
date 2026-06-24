import { getField, updateField } from "vuex-map-fields";
import dayjs from "dayjs";
const defaultProgram = {
  date: undefined,
  tahajud: 0,
  mkoth: 0,
  taraweh: 0,
  taraweh_full: 0,
  e_siam: 0,
  tahlil: 0,
  faraed: 5,
  sunan: 0,
  duha: 0,
  awabeen: 0,
  wetr: 0,
  faraed_on_time: 0,
  tikrar_on_faraed: 0,
  zikr: 0,
  zikr_tahajud: 0,
  zikr_hours: 0,
  fajr_on_mosque: 0,
  mokoth_duha: 0,
  study: 0,
  suhur_on_time: 0,
  tilaweh: 0,
  tilaweh_m: 0,
  tilaweh_avg: undefined,
  new_pages: 0,
  new_pages_goal: undefined,
  tikrar_pages: 0,
  tikrar_pages_goal: undefined,
  hifz: 0,
  bir_situations: [],
  mujahada_situations: [],
};

export const state = () => ({
  students: [],

  programs: [],

  statistics: {},

  program: { ...defaultProgram },

  colors: {},

  result: {},
});

export const getters = {
  getField,

  programMark: (state) => {
    return 0;
  },

  isFirstProgram: (state) => {
    return !state.programs.length;
  },

  programData: (state) => {
    return {
      ...state.program,
      new_pages: state.program?.new_pages || 0,
      tikrar_pages: state.program?.tikrar_pages || 0,

      bir_situations: state.program.bir_situations.filter(
        (item) => item.title && item.title.length
      ),

      mujahada_situations: state.program.mujahada_situations.filter(
        (item) => item.title && item.title.length
      ),

      new_pages_goal: 1, // fixed to 1 page per day, 2025
      tikrar_pages_goal: state.program?.tikrar_pages_goal / 30 || undefined,
      tilaweh_avg: state.program?.tilaweh_avg / 20 || undefined,
    };
  },
};

export const mutations = {
  updateField,

  SET_STUDENT_LIST: (state, value) => (state.students = value),

  RESET_PROGRAM: (state) => (state.program = { ...defaultProgram }),

  SET_PROGRAM_LIST: (state, { list, statistics, colors }) => {
    state.programs = list;

    state.statistics = statistics;

    state.colors = colors;
  },

  SET_PROGRAM: (state, value) => {
    value.bir_situations =
      value.situations?.filter((item) => item.type === "bir") || [];
    value.mujahada_situations =
      value.situations?.filter((item) => item.type === "mujahada") || [];

    state.program = value;
  },

  ADD_BIR_SITUATION: (state) =>
    state.program.bir_situations.push({ positive: true, title: "" }),

  REMOVE_BIR_SITUATION: (state, index) =>
    state.program.bir_situations.splice(index, 1),

  ADD_MUJAHADA_SITUATION: (state) =>
    state.program.mujahada_situations.push({ positive: true, title: "" }),

  REMOVE_MUJAHADA_SITUATION: (state, index) =>
    state.program.mujahada_situations.splice(index, 1),

  SET_RESULT: (state, value) => (state.result = value),
};

export const actions = {
  async students(ctx, group) {
    try {
      const data = await this.$axios.$get(`/ramadan-programs`, {
        params: {
          group,
          from: "2025-03-01", // get year of 2025
          to: dayjs().endOf("year").format("YYYY-MM-DD"),
        },
      });

      ctx.commit("SET_STUDENT_LIST", data);
    } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `/ramadan-programs/by-student/${studentId}`,
        {
          params: {
            from: "2025-03-01", // get year of 2025
            to: dayjs().endOf("year").format("YYYY-MM-DD"),
          },
        }
      );

      ctx.commit("SET_PROGRAM_LIST", data);
    } catch (err) {}
  },

  async get(ctx, id) {
    const data = await this.$axios.$get(`/ramadan-programs/${id}`);

    ctx.commit("SET_PROGRAM", data);

    ctx.commit("SET_RESULT", data.result);

    return data;
  },

  async create(ctx, student_id) {
    const res = await this.$axios.$post(`/ramadan-programs`, {
      ...ctx.getters.programData,
      student_id,
    });

    if (ctx.state.program.new_pages_goal || ctx.state.program.tilaweh_avg) {
      await ctx.dispatch("authenticate", _, { root: true });
    }

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم إضافة برنامج بنجاح", {
      root: true,
    });

    ctx.commit("SET_RESULT", res);

    return res;
  },

  async update(ctx) {
    const id = ctx.state.program.id;

    const res = await this.$axios.$put(`/ramadan-programs/${id}`, {
      ...ctx.getters.programData,
    });

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل البرنامج بنجاح", {
      root: true,
    });

    ctx.commit("SET_RESULT", res);

    return res;
  },

  async delete(ctx, id) {
    await this.$axios.$delete(`/ramadan-programs/${id}`);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم حذف البرنامج بنجاح", {
      root: true,
    });
  },
};
