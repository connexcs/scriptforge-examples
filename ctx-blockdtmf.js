/*
	Script: ctx.blockDtmf
	Description: Blocks all DTMF input during the call.
	Usage:
		1. Go to Script > Edit > Class 5 Destination.
		2. Add a destination pointing to this script.
		3. Route calls to this destination via an internal route.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	// Block DTMF inputs (defaults to all digits, 0-9)
	await ctx.blockDtmf();

	// Continue with call logic if needed
}
