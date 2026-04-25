export function randomLatency ():Promise<void> {
	return new Promise((resolve, reject) => {
		const latency = Math.round(Math.random() * 2000) + 500;
		setTimeout(() => {
			resolve();
		}, latency);
	});
}