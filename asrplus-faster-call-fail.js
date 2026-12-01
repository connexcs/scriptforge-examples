/*
	ASRPlus is a ConnexCS feature for reducing unnecessary attempts and providing faster fails on calls.
	It is most suitable for aggressive call-center traffic profiles.

	Migration note: the legacy global `api.lookup.asrplus()` is not available in the new runtime.
	The lookup is made through cxRest instead.
	TODO: confirm the ASRPlus lookup endpoint before publishing (ASRPLUS_PATH below).
*/

import cxRest from 'cxRest';

const ASRPLUS_PATH = 'asrplus'; // TODO: confirm endpoint

export async function main(data) {
	if (!data.routing) data.routing = {};
	const api = cxRest.auth('api@yourdomain.com');
	const asrplusData = await api.get(`${ASRPLUS_PATH}/${encodeURIComponent(data.routing.dest_number)}`);

	if (asrplusData.status && asrplusData.status == 'Invalid') {
		throw new Error('604 Number not Found (ASRPlus)');
	}

	data.routing.asrPlus = asrplusData;
	return data;
}
