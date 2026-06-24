import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  groups: [],
});

export const getters = {
  getField,

  selectedGroup: (state, getters, rootState, rootGetters) =>
    state.groups.find((group) => group.name === rootState.user?.group),

  groupParams: (state) => ({
    group: state.selectedGroup,
  }),

  groupsList: (state) =>
    state.groups.map((group) => ({
      text: group.slug,
      value: group.name,
    })),

  filteredGroups: (state, getters, rootState, rootGetters) => {
    const permissions = rootGetters.permissions;

    return state.groups.filter((group) => permissions.includes(group.name));
  },
};

export const mutations = {
  updateField,

  SET_GROUP_LIST: (state, value) => (state.groups = value),
};

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/groups`);

      ctx.commit("SET_GROUP_LIST", data);
    } catch (err) {}
  },
};
