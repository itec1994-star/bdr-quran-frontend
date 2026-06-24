// plugins/myPlugin.js

import Vue from 'vue'

const _achievements = ['bronze', 'silver', 'gold', 'platinum']

export default ({ app }, inject) => {
  inject('achievementTypes', Vue.observable(_achievements))
}
