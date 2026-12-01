/*
	Time based dialling restriction (server time):
		8am-9pm Monday - Friday
		8am-7pm Saturday
		Blocked Sunday
*/

export function main(data) {
	const now = new Date();
	const dayOfWeek = now.getDay();
	const hour = now.getHours();
	const err = '480 Disallowed by Date/Time Restriction';

	// Sunday - Disallowed
	if (dayOfWeek === 0) throw new Error(err);

	// Saturday
	if (dayOfWeek === 6 && (hour < 8 || hour >= 19)) throw new Error(err);

	// Weekdays
	if (hour < 8 || hour >= 21) throw new Error(err);

	return data;
}
