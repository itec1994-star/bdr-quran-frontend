import { getField, updateField } from "vuex-map-fields";
import dayjs from "dayjs";

const defaultMatchTable = {
  first_id: undefined,
  first_hifz_goal: undefined,
  first_repeat_goal: undefined,
  second_id: undefined,
  second_hifz_goal: undefined,
  second_repeat_goal: undefined,
};

export const state = () => ({
  round: {
    name: undefined,
    status: "scheduled",
    group: undefined,
    start_date: undefined,
    end_date: undefined,
    matches: [],
  },

  rounds: [],
});

export const getters = {
  getField,

  // remove empty matches
  roundData: (state) => ({
    ...state.round,
    matches: state.round.matches
      .filter((match) => match.first_id && match.second_id)
      .map((match) => ({
        first_id: match.first_id,
        first_hifz_goal: match.first_hifz_goal,
        first_repeat_goal: match.first_repeat_goal,
        second_id: match.second_id,
        second_hifz_goal: match.second_hifz_goal,
        second_repeat_goal: match.second_repeat_goal,
      })),
  }),
};

export const mutations = {
  updateField,

  SET_ROUND: (state, value) => (state.round = value),

  SET_ROUND_LIST: (state, value) => (state.rounds = value),

  RESET_DATES: (state) => {
    // setup start_date to today using dayjs:
    state.round.start_date = dayjs().format("YYYY-MM-DD");

    // setup end date to after 1 week
    state.round.end_date = dayjs().add(6, "day").format("YYYY-MM-DD");
  },

  SET_MATCHES_TABLE: (state, studentsCount) => {
    // create matches array
    state.round.matches = Array.from({ length: studentsCount / 2 }, () => ({
      ...defaultMatchTable,
    }));
  },

  ADD_MATCH_TABLE: (state) => {
    state.round.matches.push({ ...defaultMatchTable });
  },

  SELECT_STUDENT: (state, student) => {
    // find first empty match
    const index = state.round.matches.findIndex(
      (match) => !match.first_id || !match.second_id
    );

    // if match is not found, return
    if (!~index) return;

    const match = state.round.matches[index];

    // if first_id is empty, set it to student id
    if (!match.first_id) {
      match.first_id = student.id;
      match.first_name = student.name;
      match.first_hifz_goal = 1;
      match.first_repeat_goal = 20;
    } else {
      // if second_id is empty, set it to student id
      match.second_id = student.id;
      match.second_name = student.name;
      match.second_hifz_goal = 1;
      match.second_repeat_goal = 20;
    }

    state.round.matches.splice(index, 1, match);
  },

  DESELECT_STUDENT: (state, { positionIndicator, studentID }) => {
    // find match with student id
    const index = state.round.matches.findIndex(
      (match) => match.first_id === studentID || match.second_id === studentID
    );

    // if match is not found, return
    if (!~index) return;

    const match = state.round.matches[index];

    // deselect student
    match[`${positionIndicator}_id`] = undefined;
    match[`${positionIndicator}_name`] = undefined;
    match[`${positionIndicator}_hifz_goal`] = undefined;
    match[`${positionIndicator}_repeat_goal`] = undefined;

    state.round.matches.splice(index, 1, match);
  },
};

export const actions = {
  async list(ctx) {
    try {
      const res = await this.$axios.$get("/league-rounds");

      ctx.commit("SET_ROUND_LIST", res);
    } catch (err) {
      console.log(err);
    }
  },

  async create(ctx) {
    return await this.$axios.$post(`/league-rounds`, ctx.getters.roundData);
  },

  async update(ctx) {
    const roundId = ctx.state.round.id;
    return await this.$axios.$put(
      `/league-rounds/${roundId}`,
      ctx.getters.roundData
    );
  },

  async delete(ctx) {
    const roundId = ctx.state.round.id;

    return await this.$axios.$delete(`/league-rounds/${roundId}`);
  },

  async get(ctx, roundId) {
    let res = await this.$axios.$get(`/league-rounds/${roundId}`);

    ctx.commit("SET_ROUND", res);

    return;
  },
};
