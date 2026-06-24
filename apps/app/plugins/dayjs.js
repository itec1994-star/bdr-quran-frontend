import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import relativeTime from "dayjs/plugin/relativeTime";
import 'dayjs/locale/ar'

export default function (_, inject) {
  // Create custom dayjs instance with utc and timezone plugins
  dayjs.extend(utc);
  dayjs.extend(timezone);
  dayjs.extend(relativeTime)
  dayjs.locale('ar')

  // Inject to context as $dayjs
  inject("dayjs", dayjs);

  inject("dayjsTz", (date) => dayjs.utc(date).tz(dayjs.tz.guess()).format());

  inject("fromNow", (date) => dayjs.utc(date).tz(dayjs.tz.guess()).fromNow());
}
