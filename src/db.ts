import {randomLatency} from "./utils";

type Fruit = {
	name:string;
	color:string;
}

export async function getRandomFruit ():Promise<Fruit> {
	await randomLatency();

	const fruits:Fruit[] = [
		{name: 'Apple', color: 'Red'},
		{name: 'Banana', color: 'Yellow'},
		{name: 'Mango', color: 'Orange'},
		{name: 'Strawberry', color: 'Red'}
	];

	const randomIndex = Math.floor(Math.random() * fruits.length);

	return fruits[randomIndex] as Fruit;
}