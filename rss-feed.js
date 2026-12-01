/*
	Fetch and parse an RSS feed.

	Migration note: the npm rss-parser package depends on Node.js internals and is not
	available in the new runtime. The feed is fetched with the built-in fetch() and parsed
	with fast-xml-parser, loaded as an ES module from esm.sh.
*/

import { XMLParser } from 'esm.sh/fast-xml-parser@4.4.1';

const FEED_URL = 'https://feeds.bbci.co.uk/news/rss.xml';

export async function main(data) {
	const response = await fetch(FEED_URL);
	if (!response.ok) throw new Error(`Feed request failed: HTTP ${response.status}`);

	const xml = await response.text();
	const { rss } = new XMLParser().parse(xml);
	const channel = rss.channel;
	const items = [].concat(channel.item || []);

	return {
		title: channel.title,
		link: channel.link,
		items: items.map(item => ({
			title: item.title,
			link: item.link,
			pubDate: item.pubDate,
			description: item.description,
		})),
	};
}
