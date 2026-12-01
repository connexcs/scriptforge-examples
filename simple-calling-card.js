/*
	Class 5 Programmable Voice Application
	Answers the call asks the user for a phone number to dial. The call then gets sent out
	through egress routes on the same account.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	await ctx.answer();
	const { status, value } = await ctx.ivr('user/calling_card_ivr.wav', 20, 10, 15);
	if (status !== 'success' || !value) {
		await ctx.tts('No number entered. Goodbye.');
		return ctx.hangup();
	}

	// bridge(destination, server, continue_on_fail)
	await ctx.bridge(value, false, true);
}
