/*
	Script: ctx.hangup
	Description: Answer the call, speak a short message, then hang up.
	Usage:
		1. Go to Script > Edit > Class 5 Destination.
		2. Add a destination pointing to this script.
		3. Route calls to this destination via an internal route.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	await ctx.answer();
	await ctx.tts('Goodbye.');

	// End the call
	await ctx.hangup();
}
