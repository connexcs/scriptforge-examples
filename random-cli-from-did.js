/*
 * NOTE: THIS CODE IS NOW REDUNDANT AS THE FEATURE IS BUILT IN TO CONNEXCS NATIVELY.
 * It is being left here purely for reference purposes
 */

import cxRest from 'cxRest';

export async function main(data) {
	const api = cxRest.auth('api@yourdomain.com');
	const rows = (await api.get('did', { customer_id: data.routing.account_id })).map(row => row.did);
	data.routing.cli = rows[Math.floor(Math.random() * rows.length)];
	if (data.routing.egress_routing) {
		data.routing.egress_routing.forEach(er => {
			if (er.gw) {
				Object.keys(er.gw).forEach(id => {
					er.gw[id].cli = data.routing.cli;
				});
			}
		});
	}
	return data;
}
