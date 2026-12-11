import { useState } from "react"

function UjBolygo() {

    const [neve, setNeve] = useState("")
    const [tipusId, setTipusId] = useState("")
    const [tomeg, setTomeg] = useState("")
    const [sugar, setSugar] = useState("")
    const [holdak, setHoldak] = useState("")
    const [napTav, setNapTav] = useState("")
    const [foldTav, setFoldTav] = useState("")
    const [leiras, setLeiras] = useState("")
    const [url, setUrl] = useState("")

    const mentes = () => {

        fetch("http://localhost:3000/ujbolygo", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                neve,
                tipus_id: Number(tipusId),
                tomeg: Number(tomeg),
                egyenlitori_sugar: Number(sugar),
                holdak_szama: Number(holdak),
                nap_tavolsag: Number(napTav),
                fold_tavolsag: Number(foldTav),
                leiras,
                url
            })
        })
        .then(res => res.json())
        .then(() => {
            alert("Sikeres hozzáadás!")
        })

    }

    return (
        <div className="container mt-4">
            <h1>Új bolygó</h1>

            <input className="form-control mb-2" placeholder="Név"
                value={neve}
                onChange={(e) => setNeve(e.target.value)}
            />

            <input className="form-control mb-2" placeholder="Típus ID"
                value={tipusId}
                onChange={(e) => setTipusId(e.target.value)}
            />

            <input className="form-control mb-2" placeholder="Tömeg"
                value={tomeg}
                onChange={(e) => setTomeg(e.target.value)}
            />

            <input className="form-control mb-2" placeholder="Egyenlítői sugár"
                value={sugar}
                onChange={(e) => setSugar(e.target.value)}
            />

            <input className="form-control mb-2" placeholder="Holdak száma"
                value={holdak}
                onChange={(e) => setHoldak(e.target.value)}
            />

            <input className="form-control mb-2" placeholder="Nap távolság"
                value={napTav}
                onChange={(e) => setNapTav(e.target.value)}
            />

            <input className="form-control mb-2" placeholder="Föld távolság"
                value={foldTav}
                onChange={(e) => setFoldTav(e.target.value)}
            />

            <textarea className="form-control mb-2"
                placeholder="Leírás"
                value={leiras}
                onChange={(e) => setLeiras(e.target.value)}
            />

            <input className="form-control mb-2"
                placeholder="Kép URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />

            <button
                className="btn btn-success"
                onClick={mentes}
            >
                Mentés
            </button>
        </div>
    )

}

export default UjBolygo