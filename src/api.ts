import type { CardData } from "./types"

async function fetchRequest<T>(path : string) : Promise<T>{
    const response = await fetch(path)

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`)
    }

    return (await response.json()) as T
}

export function fillCardList(element_id : string){
    let list = document.getElementById(element_id)
    if (list == null){
        throw Error(`not found element with id ${element_id}`) //TODO handle error
    }else{
        list = list!
    }
    list.innerHTML = ""

    fetchRequest<Array<CardData>>("/getcards")
}

function onFilterConfirm(){

}

function getFilters(){

}

function onSearchConfirm(){

}

function getSearchRequest(){

}

function onCardClicked(){

}