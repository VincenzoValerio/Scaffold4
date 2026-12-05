// import Componente from "@/components/Componente"

import { useState } from "react"

// const todoList = [
// 	"realizzare scaffold",
// 	"popolare componenti",
// 	"testare applicazione"
// ]

export default function App() {

	function addTodo() {
		// todoList.push("Aggiunta nuovo elemento")
		// console.log("Aggiunta nuovo elemento", todoList)
		// const nuovoValore = ["Nuovo elemento"]

		// const nuovoValore = todoList // l'array è lo stesso
		// const nuovoValore = [...todoList] // copia dell'array
		// nuovoValore.push("Nuovo elemento")

		// sintassi alternativa per copia array
		const nuovoValore = [
			...todoList,
			"Nuovo Elemento"
		]

		setTodoList(nuovoValore)

	}

	const [todoList, setTodoList] = useState(["uno", "due", "tre"])

	return (
		<>

			<h2>ToDo List</h2>

			<ul>
				{todoList.map((todoItem, i) => <li key={i}>{todoItem}</li>)}
			</ul>

			<input type="text" placeholder="nuovo todo" />
			<button onClick={addTodo}>Aggiungi elemento</button>

			{/* <Componente /> */}
		</>
	)
}