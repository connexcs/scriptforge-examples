/*
	DID Driver template.
	Each exported function is called by the platform when searching, allocating,
	releasing or listing DIDs from your provider.
*/

export async function search({ number }) {
	// Returns Array of Objects, e.g [{did:'1234'}]
}

export async function allocate({ did }) {
	// The information returned by this function will be passed to
	// https://api-docs.connexcs.com/#api-Did-Create
}

export async function release({ did }) {
	// Returns True / False
}

export async function list() {
	// Returns Array of Objects, e.g [{did:'1234'}]
}
