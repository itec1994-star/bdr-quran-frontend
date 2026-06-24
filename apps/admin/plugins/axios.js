export default function ({ $axios, app, redirect }) {
  $axios.onError((error) => {
    const errors = error?.response?.data.errors || error?.response?.data;

    const errorMessage = Object.keys(errors)
      .map((key) => errors[key])
      .join("\n") || error.response.data.message

    // eslint-disable-next-line no-console
    // show error alert
    app.store.commit("SHOW_ERROR_MESSAGE", errorMessage);

    const code = parseInt(error.response && error.response.status)

    // check if the code is 401 => redirect to login
    if (code === 401) {
      redirect('/login')
    }
  })

  $axios.onRequest((config) => {
    if (!config.headers.common.Authorization)
      $axios.setToken(app.$cookies.get('__token__'), 'Bearer')
  })
}
