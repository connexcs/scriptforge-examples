/*
	This function will allow a call that comes in on a "shared", CLI to be sent to the Class 5 system
	impersonating a different customer. The customer will be chosen based upon a pre-entered CLI.

	This technique allows the system to then be used for pinless calling card services.

	Replace 'api@yourdomain.com' with your API user.

	NOT YET FUNCTIONAL: the legacy cxHelper.generatePbxSecurityKey() is not yet available in the
	new runtime, so the X-CX-Sec header cannot be regenerated for the new customer. Until a
	host-side helper is added (tracked in connexcs/scriptforge#13), this script rejects the call
	rather than sending a request that would fail the Class 5 security check.
*/

import cxRest from 'cxRest';

export async function main(data) {
	const api = cxRest.auth('api@yourdomain.com');
	const clis = await api.get('cli', { cli: data.routing.cli });
	if (!clis.length) throw new Error('401 CLI Not Authorized');

	const companyId = clis[0].company_id;

	// Remove this line once generatePbxSecurityKey is available (connexcs/scriptforge#13).
	throw new Error('501 Account jump requires a PBX security key helper (connexcs/scriptforge#13)');

	data.routing.egress_routing.forEach(row => {
		const kvCustomerId = row.headers.find(hdr => hdr.key === 'X-Customer-ID');
		if (kvCustomerId) kvCustomerId.value = companyId;

		// TODO (connexcs/scriptforge#13): regenerate X-CX-Sec for companyId and data.routing.server
		// const kvCxSec = row.headers.find(hdr => hdr.key === 'X-CX-Sec');
		// kvCxSec.value = await generatePbxSecurityKey(companyId, data.routing.server);
	});

	return data;
}
