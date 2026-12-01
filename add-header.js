/*
	Add Custom SIP Headers to Outbound Call
	Usage: Class 4 routing script, assigned to a route or customer.
*/

export function main(data) {
	// egress_routing is a list with one entry per egress route; add the header to each.
	(data.routing.egress_routing || []).forEach(route => {
		if (!route.headers) route.headers = [];
		route.headers.push({ key: 'X-Timestamp', value: String(Date.now()) });
	});
	return data;
}
