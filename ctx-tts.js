/*
	Script: ctx.tts
	Description: Use TTS (Text-to-Speech) to speak a message.
*/

import cxC5Server from 'cxC5Server';

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);

	await ctx.answer(); // Required before playing audio or TTS

	// Use TTS to speak a message
	await ctx.tts('Thank you for calling. Please wait while we connect you.');
}
