import { proizvodi } from "./ProizvodiPodaci";

// 1/4 Read od CRUD
async function get(){
    return {data: proizvodi}
}

export default{
    get
}
