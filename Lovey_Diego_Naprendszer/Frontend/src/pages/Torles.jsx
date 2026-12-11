import { useState } from "react"

function Torles() {

    const [id, setId] = useState("")

    const torles = () => {

        fetch(`http://localhost:3000/torles/${id}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message)
            })

    }

    return (

        <div className="container mt-4">

            <h1>Bolygó törlése</h1>

            <input
                className="form-control mb-2"
                placeholder="Bolygó ID"
                value={id}
                onChange={(e) => setId(e.target.value)}
            />

            <button
                className="btn btn-danger"
                onClick={torles}
            >
                Törlés
            </button>

        </div>

    )

}

export default Torles