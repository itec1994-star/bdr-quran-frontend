export default function ({ $axios, app, redirect }) {
  $axios.onError((error) => {
    const errors = error?.response?.data?.errors || error?.response?.data;

    let errorMessage = error.message;

    if (errors && typeof errors === 'object') {
      errorMessage = Object.keys(errors)
        .map((key) => errors[key])
        .join("\n") || error.response?.data?.message || error.message;
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }

    // show error alert
    app.store.commit("SHOW_ERROR_MESSAGE", errorMessage);

    const code = parseInt(error.response && error.response.status);

    // check if the code is 401 => redirect to login
    if (code === 401) {
      // clear cookies
      app.$cookies.removeAll();

      redirect("/login");
    }
  });

  $axios.onRequest((config) => {
    if (!config.headers.common.Authorization)
      $axios.setToken(app.$cookies.get("__token__"), "Bearer");
  });
}
