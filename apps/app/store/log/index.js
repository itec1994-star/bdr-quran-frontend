import dayjs from "dayjs";
import { orderBy } from "lodash";
import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  current: {},
  logs: [],
});

export const getters = {
  getField,

  newOldLog: (state) => state.logs.filter((log) => log.type === "hifz"),

  repeatsLogs: (state) => state.logs.filter((log) => log.type === "repeat"),

  sevensLogs: (state) =>
    state.logs.filter(
      (log) =>
        log.type === "repeat" &&
        log.additional_info.total <= 7 &&
        log.additional_info.state === "s"
    ),

  hifzLogs: (state, getters) =>
    orderBy(
      [...getters.newOldLog, ...getters.sevensLogs],
      ["date", "additional_info.created_at"],
      ["desc", "desc"]
    ),

  currentSurahPages: (state, getters, rootState, rootGetters) => {
    if (!state.current?.surah) return 0;
    return rootGetters["surah/getSurahPages"](state.current?.surah);
  },

  progress: (state, getters) =>
    (state.current?.pages / getters.currentSurahPages) * 100,

  lastNewPageDate: (state, getters) => {
    const logDate = getters.hifzLogs.find(
      (log) => log.additional_info.new_pages
    )?.date;

    // return difference between now and last hifz with new pages using dayjs
    return dayjs().diff(logDate, "day");
  },
};

export const mutations = {
  updateField,

  SET_LOG: (state, res) => {
    state.logs = res.data;

    state.current = res.current;
  },
};

export const actions = {
  async get(ctx, userId) {
    const res = await this.$axios.$get(`students/${userId}/logs`);

    // show toaster message
    ctx.commit("SET_LOG", res);
  },
};
