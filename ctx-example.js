/*
	Script: ctx Example
	Description: Example using ctx to answer call, speak and hang up
	Usage: To use this script, go to Script > Edit > Class 5 Destination, add a new destination pointing to this script. Then route customer calls to it via an internal route.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	await ctx.answer();
	await ctx.tts('Call was successful. Hello World!');
	await ctx.hangup();
}
