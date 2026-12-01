/*
	Script: PIN Verification.
	Description: PIN verification using IVR audio file
	Usage: Class 5 Programmable voice application

	PINs are stored in cxKV under the key "pin_<cli>". A CLI with no stored PIN is always rejected.
	Failed attempts are counted per CLI per day.
*/

import cxC5Server from 'cxC5Server';
import { kv, incr } from 'cxKV';

const MAX_ATTEMPTS = 3;

export async function main(data) {
	const ctx = new cxC5Server(process.env.CORRELATION_ID);
	const cli = (await ctx.get('sip_from_user')) || 'unknown';
	console.log(`CLI via SIP header: ${cli}`);

	try {
		await ctx.answer();
		await ctx.tts('Welcome to the secure system.');

		for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
			const { status, value } = await ctx.ivr('ivr/ivr-aint_nobody_got_time_for_that.wav', 10, 4, 4); // Replace the audio file.

			console.log(`PIN Entry Attempt ${attempt}: status=${status}, value=${value}`);

			if (status !== 'success') {
				await ctx.tts('No PIN entered. Please try again.');
				continue;
			}

			if (await validatePIN(cli, value)) {
				await ctx.tts('PIN verified successfully. Welcome!');
				await grantAccess(ctx);
				return;
			}

			if (attempt < MAX_ATTEMPTS) {
				await ctx.tts('Invalid PIN. Please try again.');
			} else {
				await ctx.tts('Too many failed attempts. Access denied.');
				await logFailedAttempt(cli);
			}
		}

		await ctx.hangup();
	} catch (error) {
		console.error('Script error:', error);
		await ctx.tts('System error. Please try again later.');
		await ctx.hangup();
	}
}

async function validatePIN(cli, pin) {
	const storedPin = await kv.get(`pin_${cli}`);
	if (!storedPin) return false; // No PIN configured for this CLI: never fall back to a default
	return pin === String(storedPin);
}

async function grantAccess(ctx) {
	// Replace with your own logic, e.g. ctx.bridge('1001')
	await ctx.tts('Access granted.');
	await ctx.hangup();
}

async function logFailedAttempt(cli) {
	const today = new Date().toISOString().split('T')[0];
	await incr(`failed_attempts_${cli}_${today}`, 1, 86400); // Expires in 24 hours
}
