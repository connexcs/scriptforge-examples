/*
	Script: ctx.echo
	Description: Echo the call. Sends audio back to the caller for testing.
	Usage:
		1. Go to Script > Edit > Class 5 Destination.
		2. Add a destination pointing to this script.
		3. Route calls to this destination via an internal route.
		- You can use this for audio loopback tests or troubleshooting RTP/media paths.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	await ctx.echo();
}
