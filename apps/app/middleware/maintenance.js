export default function ({ redirect, route, $config }) {
  let isMaintenance = $config.maintenanceMode;

  if (isMaintenance) {
    return redirect("/maintenance");
  }
}
