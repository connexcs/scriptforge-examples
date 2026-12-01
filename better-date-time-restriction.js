/*
Example code to be set in customer or in route

[schedule]
week = "9-21"
offset = -4

This will allow the customer to dial on Weekdays between 9am and 9pm weekdays only.
*/

export function main(data) {
	if (!data.schedule) return data;

	const offset = data.schedule.offset || 0;

	const date = new Date(new Date().getTime() + offset * 3600 * 1000);
	const dayOfWeek = date.getUTCDay();
	const hour = date.getUTCHours();

	const isWeekDay = !(dayOfWeek == 6 || dayOfWeek == 0);

	const scheduleText = isWeekDay ? data.schedule.week : data.schedule.weekend;

	if (!scheduleText) throw new Error('480 Disallowed by Date/Time Restriction');

	const [startHour, endHour] = scheduleText.split('-').map(Number);
	if (!(startHour >= 0 && startHour < 24)) throw new Error('503 Date/Time Restriction Syntax Error');
	if (!(endHour >= 0 && endHour < 24)) throw new Error('503 Date/Time Restriction Syntax Error');

	if (hour < startHour) throw new Error('480 Disallowed by Date/Time Restriction');
	if (hour > endHour) throw new Error('480 Disallowed by Date/Time Restriction');

	return data;
}
