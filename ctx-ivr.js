/*
	Script: IVR with timeout routing
	Description: Play prompt, collect 1-digit DTMF input.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	await ctx.answer();

	// ivr(file, timeoutSeconds, minDigits, maxDigits, terminators)
	const { status, value } = await ctx.ivr('user/welcome.wav', 15, 1, 1, '#');
	console.log(`DTMF status: ${status}, value: ${value}`);

	if (!value) {
		await ctx.tts('No input received. Transferring your call.');
		await ctx.bridge('1001'); // Fallback extension
	} else if (value === '1') {
		await ctx.tts('You pressed 1. Routing your call.');
		await ctx.bridge('1002');
	} else {
		await ctx.tts(`You pressed ${value}.`);
		await ctx.hangup();
	}
}
