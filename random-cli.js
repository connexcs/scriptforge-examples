/*
	Choose a random CLI from a fixed list.
*/

export function main(data) {
	const cliList = ['1111111', '2222222', '3333333', '4444444'];
	data.routing.cli = cliList[Math.floor(Math.random() * cliList.length)];
	if (data.routing.egress_routing) {
		data.routing.egress_routing.forEach(er => {
			if (er.gw) {
				Object.keys(er.gw).forEach(id => {
					er.gw[id].cli = data.routing.cli;
				});
			}
		});
	}
	return data;
}
