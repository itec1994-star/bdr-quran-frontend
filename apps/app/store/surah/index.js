import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  surahs: [],
});

export const getters = {
  getField,

  surahs: (state) => state.surahs.map((surah) => surah.name),

  getSurahPages: (state) => (surah) => {
    return state.surahs.find((s) => s.name.trim() === surah)?.pages || 0;
  },
};

export const mutations = {
  updateField,

  SET_SURAH_LIST: (state, value) => (state.surahs = value),
};

export const actions = {
  async list(ctx) {
    try {
      if (ctx.state.surahs.length) return;

      const data = await this.$axios.$get(`/surahs`);

      ctx.commit("SET_SURAH_LIST", data);
    } catch (err) {}
  },
};
