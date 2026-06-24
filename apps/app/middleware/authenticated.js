export default function ({ app, redirect, route }) {
  // Skip authentication check if already on login page
  if (route.path === "/login") {
    return;
  }

  // get user from cookies
  const user = app.$cookies.get("user");

  // if no user object, redirect to login
  if (!user) {
    redirect("/login");
  }
}
