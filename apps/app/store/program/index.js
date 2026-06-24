import dayjs from "dayjs";
import { getField, updateField } from "vuex-map-fields";

const defaultProgram = {
  date: new Date().toISOString().split("T")[0],
  faraed: 5,
  sunan: 0,
  tahajud: 0,
  duha: 0,
  awabeen: 0,
  witr: 0,
  qiam: 0,
  mokoth: 0,
  bakarah: 0,
  anaam: 0,
  siam: 0,
  hifz: 0,
  awrad: 0,
  mokoth_duha: 0,
  zikr: 0,
  lost_time: 0,
};
export const state = () => ({
  programs: [],
  average: 0,
  previous_week_avg: null,
  stats: {},

  from: "",
  to: "",

  program: { ...defaultProgram },
  dateFilter: "current",

  customDate: { from: "", to: "" },
});

export const getters = {
  getField,

  dates: (state) => {
    if (state.dateFilter === "current") return { week: 0 };
    if (state.dateFilter === "last") return { week: 1 };
    else if (state.dateFilter === "all") return {};
    else return state.customDate;
  },

  programMark: (state) => {
    let mark = 0;

    const program = state.program;

    // faraed
    mark -= (5 - program.faraed) * 2;

    // sunan
    mark += program.sunan > 12 ? 2 : program.sunan > 6 ? 1 : 0;

    // duha - awabeen - witr
    mark += program.duha + program.awabeen + program.witr;

    // Tahajud - qiam
    mark += (program.tahajud + program.qiam) * 4;

    // mkoth - siam - awrad - hifz
    mark += (program.mokoth + program.siam + program.awrad + program.hifz) * 2;

    // bakarah - anaam
    mark += program.bakarah + program.anaam;

    return (mark * 100) / 14.28;
  },

  expectedCount: (state) => {
    const from = new Date(state.from);
    const today = new Date();
    const to = Math.min(today, new Date(state.to));

    return dayjs(to).diff(from, "day") + 1;
  },

  missingPrograms: (state, getters) =>
    getters.expectedCount - state.programs.length,
};

export const mutations = {
  updateField,

  RESET_PROGRAM: (state) => (state.program = { ...defaultProgram }),

  SET_PROGRAM_LIST: (
    state,
    { list, average, previous_week_avg, stats, from, to }
  ) => {
    state.programs = list;
    state.average = average;
    state.previous_week_avg = previous_week_avg;
    state.stats = stats;
    state.from = from;
    state.to = to;
  },

  SET_PROGRAM: (state, value) => (state.program = value),
};

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/programs`);

      ctx.commit("SET_PROGRAM_LIST", data);
    } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `/normal-programs/by-student/${studentId}`,
        {
          params: ctx.getters.dates,
        }
      );

      ctx.commit("SET_PROGRAM_LIST", data);
    } catch (err) {}
  },

  async get(ctx, id) {
    const data = await this.$axios.$get(`/normal-programs/${id}`);

    ctx.commit("SET_PROGRAM", data);

    return data;
  },

  async create(ctx, student_id) {
    await this.$axios.$post(`/normal-programs`, {
      ...ctx.state.program,
      student_id,
    });

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم إضافة برنامج بنجاح", {
      root: true,
    });
  },

  async update(ctx) {
    const id = ctx.state.program.id;

    await this.$axios.$put(`/normal-programs/${id}`, ctx.state.program);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم تعديل البرنامج بنجاح", {
      root: true,
    });
  },

  async delete(ctx, id) {
    await this.$axios.$delete(`/normal-programs/${id}`);

    ctx.commit("SHOW_SUCCESS_MESSAGE", "تم حذف البرنامج بنجاح", {
      root: true,
    });
  },
};
