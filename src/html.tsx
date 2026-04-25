import {Suspense, type PropsWithChildren} from "hono/jsx";
import {getRandomFruit} from "./db";

function Layout (props:PropsWithChildren) {
	return (
		<html>
			<head>
				<link rel="stylesheet" href="/styles.css" />
			</head>
			<body>
				{props.children}
			</body>
		</html>
	);
};

async function Fruit () {
	const fruit = await getRandomFruit();
	return (<div>{fruit.name} <small>({fruit.color})</small></div>);
}

export function FruitsPage () {
	return(
		<Layout>
			<Suspense fallback={<div>Loading fruit...</div>}>
				<Fruit/>
			</Suspense>
			<Suspense fallback={<div>Loading fruit...</div>}>
				<Fruit/>
			</Suspense>
			<Suspense fallback={<div>Loading fruit...</div>}>
				<Fruit/>
			</Suspense>
			<Suspense fallback={<div>Loading fruit...</div>}>
				<Fruit/>
			</Suspense>
			<Suspense fallback={<div>Loading fruit...</div>}>
				<Fruit/>
			</Suspense>
		</Layout>
	);
}