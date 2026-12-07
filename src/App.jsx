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
		// const nuovoValore = [
		// 	...todoList,
		// 	userInput
		// ]

		// setTodoList(nuovoValore)

		// setUserInput("")

		console.log("Aggiungi nuovo item")

		const nuovoOggettoTodo = {
			titolo: titolo,
			descrizione: descrizione,
			isImportante: isImportante,
			categoria: categoria
		}

		const nuovaLista = [
			...todoList,
			nuovoOggettoTodo
		]
		setTodoList(nuovaLista)
	}

	function updateTitolo(event) {
		// const inputEl = event.target // il soggetto dell'evento = <input>
		// const valoreInput = inputEl.value // il valore dell'input

		// console.log("Qualcosa è cambiato")

		// setUserInput(valoreInput)

		setTitolo(event.target.value) // <-- versione in unica riga
	}

	function updateDescrizione(event) {
		setDescrizione(event.target.value)
	}

	function updateIsImportante(event) {
		setIsImportante(event.target.checked)
	}

	function updateCategoria(event) {
		setCategoria(event.target.value)
	}

	// const [todoList, setTodoList] = useState(["uno", "due", "tre"])

	// const todoListInitial = [
	// 	"realizzare scaffold",
	// 	"popolare componenti",
	// 	"testare applicazione"
	// ]

	// const todoListInitial = [
	// 	{
	// 		titolo: "Esempio di Todo",
	// 		descrizione: "Descrizione molto lunga",
	// 		isImportante: true,
	// 		categoria: "lavoro"
	// 	},
	// 	{
	// 		titolo: "Altro",
	// 		descrizione: "Descrizione molto lunga",
	// 		isImportante: false,
	// 		categoria: "altro"
	// 	}
	// ]

	// const [todoList, setTodoList] = useState(todoListInitial)

	const [todoList, setTodoList] = useState([])

	const [titolo, setTitolo] = useState('titolone')
	const [descrizione, setDescrizione] = useState('lunga descrizione')
	const [isImportante, setIsImportante] = useState(true)
	const [categoria, setCategoria] = useState('lavoro')

	return (
		<>

			{/* Visualizzo lista */}
			<h2>ToDo List</h2>

			<ul>
				{todoList.map((todoItem, i) =>
					<li key={i}>{todoItem.titolo} - {todoItem.categoria}</li>)}
			</ul>

			{/* Inserimento nuovo item */}
			<input value={titolo} onChange={updateTitolo} type="text" placeholder="nuovo todo" />

			<textarea value={descrizione} onChange={updateDescrizione} />

			<input type="checkbox" checked={isImportante} onChange={updateIsImportante} />

			<select value={categoria} onChange={updateCategoria}>
				<option value="casa">Casa</option>
				<option value="lavoro">Lavoro</option>
				<option value="altro">Altro</option>
			</select>

			<button onClick={addTodo}>Aggiungi elemento</button>

			<div>Stai per inserire:
				<ul>
					<li>Titolo: {titolo}</li>
					<li>Descrizione: {descrizione}</li>
					<li>Is Importante: {isImportante ? "si" : "no"}</li>
					<li>Categoria: {categoria}</li>
				</ul>
			</div>

			{/* <Componente /> */}
		</>
	)
}