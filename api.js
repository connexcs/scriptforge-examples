/*
	Uses cxRest to authenticate and fetch customer data from the ConnexCS API.
	Replace 'api@yourdomain.com' with your API user (or a cxo... API token).
*/

import cxRest from 'cxRest';

export async function main(data) {
	const api = cxRest.auth('api@yourdomain.com');
	return api.get('customer');
}
