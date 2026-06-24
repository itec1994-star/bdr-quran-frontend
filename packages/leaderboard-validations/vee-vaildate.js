/* eslint-disable camelcase */
import { extend } from 'vee-validate'
import { localize } from 'vee-validate'
import ar from 'vee-validate/dist/locale/ar.json'

localize('ar', ar)

import { required, min, max, email, confirmed, alpha_num, length } from 'vee-validate/dist/rules'

extend('required', { ...required })

extend('positive', { validate: value => value > 0 })

extend('min', { ...min })

extend('max', { ...max })

extend('alpha_num', { ...alpha_num })

extend('email', { ...email })

extend('confirmed', { ...confirmed })

extend('length', { ...length })

extend('json', {
	validate: value => {
		try {
			JSON.parse(value)
			return true
		} catch {
			return false
		}
	}
})

extend('url', {
	validate: value =>
		!!new RegExp(
			'^(https?:\\/\\/)?' + // protocol
				'((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
				'((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
				'(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
				'(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
				'(\\#[-a-z\\d_]*)?$',
			'i'
		) // fragment locator
			.test(value)
})
