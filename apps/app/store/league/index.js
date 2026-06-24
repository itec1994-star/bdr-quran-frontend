import { getField, updateField } from "vuex-map-fields";

export const state = () => ({
  students: [],
});

export const getters = {
  getField,

  standings: (state) =>
    // deep clone students using concat
    state.students.concat().sort(
      // sort by points_sum desc
      // if equal, sort by percentage_avg desc
      (a, b) =>
        Number(b.result.points_sum) - Number(a.result.points_sum) ||
        Number(b.result.percentage_avg) - Number(a.result.percentage_avg)
    ),

  topHifzTargetAchieved: (state) =>
    // deep clone students using concat
    state.students
      .concat()
      .sort((a, b) => b.result.hifz_goal_achieved - a.result.hifz_goal_achieved)
      .slice(0, 6),

  topRepeatTargetAchieved: (state) =>
    // deep clone students using concat
    state.students
      .concat()
      .sort(
        (a, b) => b.result.repeat_goal_achieved - a.result.repeat_goal_achieved
      )
      .slice(0, 6),

  topPercentage: (state) =>
    // deep clone students using concat
    state.students
      .concat()
      .sort((a, b) => b.result.percentage_avg - a.result.percentage_avg)
      .slice(0, 6),

  topHifz: (state) =>
    // deep clone students using concat
    state.students
      .concat()
      .sort((a, b) => b.result.hifz_result - a.result.hifz_result)
      .slice(0, 6),

  topRepeat: (state) =>
    // deep clone students using concat
    state.students
      .concat()
      .sort((a, b) => b.result.repeat_result - a.result.repeat_result)
      .slice(0, 6),

  topPoints: (state, getters) =>
    // deep clone students using concat
    getters.standings.slice(0, 6),
};

export const mutations = {
  updateField,

  SET_STUDENT_LIST: (state, value) => (state.students = value),
};

export const actions = {
  async students(ctx, payload) {
    try {
      const data = await this.$axios.$get(`/league-rounds/standing`, {
        params: payload,
      });

      ctx.commit("SET_STUDENT_LIST", data);
    } catch (err) {}
  },
};
