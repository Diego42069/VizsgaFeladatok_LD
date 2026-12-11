import { useEffect, useState } from "react"

function Bolygok() {

    const [bolygok, setBolygok] = useState([])

    useEffect(() => {

        fetch("http://localhost:3000/bolygok")
            .then(res => res.json())
            .then(data => {
                console.log(data.result)
                setBolygok(data.result)
            })

    }, [])

    return (

        <div className="container mt-4">

            <h1>Bolygók</h1>

            <div className="row">

                {bolygok.map((bolygo) => (

                    <div
                        className="col-md-4 mb-4"
                        key={bolygo.bolygo_id}
                    >

                        <div className="card h-100">

                            <img
                                src={bolygo.url}
                                className="card-img-top"
                                alt={bolygo.neve}
                            />

                            <div className="card-body">

                                <h4>{bolygo.neve}</h4>

                                <p>
                                    Tömeg: {bolygo.tomeg}
                                </p>

                                <p>
                                    Holdak száma: {bolygo.holdak_szama}
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    )

}

export default Bolygok