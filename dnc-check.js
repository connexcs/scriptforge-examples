/*
	DNC (Do Not Call) check for Class 4 routing.

	Migration note: the legacy cxUserspace database is not available in the new runtime.
	DNC numbers are now stored in the cxKV key-value store under the key "dnc:<number>".

	To add a number to the list from another script:
		import { kv } from 'cxKV';
		await kv.set('dnc:447700900123', true);
*/

import { kv } from 'cxKV';

export async function main(data) {
	const listed = await kv.get(`dnc:${data.routing.dest_number}`);
	if (listed) throw new Error('604 Number on DNC List');
	return data;
}
