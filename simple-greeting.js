/*
	Script: Simple Greeting
	Description: Answers the call, greets the caller by the number they are calling from, then hangs up.
	Usage: Class 5 programmable voice application.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	const cli = await ctx.get('sip_from_user');

	await ctx.answer();
	if (cli) {
		await ctx.tts(`Hello, thank you for calling from ${cli.split('').join(' ')}.`);
	} else {
		await ctx.tts('Hello, thank you for calling.');
	}
	await ctx.tts('Goodbye.');
	await ctx.hangup();
}
