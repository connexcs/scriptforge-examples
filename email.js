/*
	Send an email using a template.
	Don't forget to add a template from Setup > Settings > Templates.
*/

import { email } from 'cxSend';

export async function main(data) {
	return email({
		to: 'joe@blogs.com',
		template: 'scriptforge',
		vars: {
			name: 'Joe Bloggs',
		},
	});
}
