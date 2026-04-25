export enum EROUTES {
    INIT = "/",
    LIST = "/list",
    MATERIAL = "/material",
    ADDMATERIAL = "/add-material"
}

export interface CardData{
    material_id : Number,
    material_name : string,
    theme_name : string,
    read_time : Number,
}

export interface TextBlock{
    id : Number,
    title : string,
    content : string,
    deleted : Boolean
}

export interface Question{
    id : Number,
    question : string,
    ans1 : string,
    ans2 : string,
    ans3 : string,
    ans4 : string,
    rightAnswer : Number,
}