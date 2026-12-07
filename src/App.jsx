// import Componente from "@/components/Componente"

import { useState } from "react"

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
			userInput
		]

		setTodoList(nuovoValore)

		setUserInput("")
	}

	function updateUserText(event) {
		// const inputEl = event.target // il soggetto dell'evento = <input>
		// const valoreInput = inputEl.value // il valore dell'input

		// console.log("Qualcosa è cambiato")

		// setUserInput(valoreInput)

		setUserInput(event.target.value) // <-- versione in unica riga
	}

	// const [todoList, setTodoList] = useState(["uno", "due", "tre"])

	// const todoListInitial = [
	// 	"realizzare scaffold",
	// 	"popolare componenti",
	// 	"testare applicazione"
	// ]

	// const [todoList, setTodoList] = useState(todoListInitial)

	const [todoList, setTodoList] = useState([])

	const [userInput, setUserInput] = useState("")

	return (
		<>

			<h2>ToDo List</h2>

			<ul>
				{todoList.map((todoItem, i) => <li key={i}>{todoItem}</li>)}
			</ul>

			<input value={userInput} onChange={updateUserText} type="text" placeholder="nuovo todo" />
			<button onClick={addTodo}>Aggiungi elemento</button>

			<p>L'utente ha scritto: {userInput}</p>

			{/* <Componente /> */}
		</>
	)
}