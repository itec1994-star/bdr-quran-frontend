module.exports = {
	apps: [
		{
			name: 'evally admin',
			exec_mode: 'cluster',
			instances: 1,
			script: './node_modules/nuxt/bin/nuxt.js',
			args: 'start ./apps/admin'
		},
		{
			name: 'evally app',
			exec_mode: 'cluster',
			instances: 1,
			script: './node_modules/nuxt/bin/nuxt.js',
			args: 'start ./apps/app'
		}
	]
}
