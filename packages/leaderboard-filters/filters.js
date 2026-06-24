import Vue from 'vue'
import Vue2Filters from 'vue2-filters'
import dayjs from 'dayjs'
import 'dayjs/locale/ar' // import the Arabic locale
import relativeTime from 'dayjs/plugin/relativeTime'
import localeData from 'dayjs/plugin/localeData'

dayjs.extend(relativeTime) // use the relativeTime plugin
dayjs.extend(localeData) // use the localeData plugin
dayjs.locale('ar') // set the locale to Arabic

Vue.use(Vue2Filters)

Vue.filter('lightClasses', (light, color) => (light ? `lighten-5 ${color}--text` : ''))

Vue.filter('activeColor', value => (value ? 'success' : 'error'))

Vue.filter('publishedColor', value => (value ? 'success' : 'gray-500'))

Vue.filter('publishedChipColor', value => (value ? 'success' : ''))

Vue.filter('nextArrow', isRTL => (isRTL ? `mdi-chevron-left` : 'mdi-chevron-right'))

Vue.filter('prevArrow', isRTL => (isRTL ? `mdi-chevron-right` : 'mdi-chevron-left'))

Vue.filter('formatBytes', bytes => {
	if (bytes === 0) return '0 Bytes'
	const k = 1024
	const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
	const i = Math.floor(Math.log(bytes) / Math.log(k))
	return parseFloat((bytes / Math.pow(k, i)).toFixed(0)) + ' ' + sizes[i]
})

// format distance in days
Vue.filter('dateFromNow', date => {
	const diff = dayjs().diff(dayjs(date), 'day')

	if (diff === 0) return 'اليوم'

	return `منذ ${diff} يوم`
})

Vue.filter('rounded', value => Math.round(value * 4) / 4)
