import { useState } from "react"

export default function Componente() {
	let [variabile, setVariabile] = useState(0)
	return <div className="component">Sono un Componente! State: {variabile}</div>
}