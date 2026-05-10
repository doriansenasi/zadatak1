import { useEffect, useState } from "react"
import ProizvodiService from "../../services/proizvodi/ProizvodiService"

export default function ProizvodiPregled(){

    const [proizvodi, setProizvodi] = useState([])

    useEffect(()=>{
        ucitajProizvode()
    },[])

    async function ucitajProizvode() {
        await ProizvodiService.get().then((odgovor)=>{
            setProizvodi(odgovor.data)
        })
    }

    return(
        <>
        <ol>
            {proizvodi && proizvodi.map((proizvod)=>(
                <li key={proizvod.sifra}>
                    {proizvod.naziv} — {proizvod.vrsta} — {proizvod.cijena.toFixed(2)} € — {proizvod.dostupan ? 'Dostupno' : 'Nije dostupno'}
                </li>
            ))}
        </ol>
        </>
    )
}
