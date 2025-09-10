export interface IRepository<T> // interface générique avec un type T
{
    findAll():Promise<T[]>; // fonction qui retourne une promesse d'un tableau de T
    findById(id:number) : Promise<T | null>; // fonction qui retourne une promesse d'un T ou null
    create(data: Omit<T, "id">) : Promise<T>; // fonction qui retourne une promesse d'un T
    update(id:number, data:Partial<T>): Promise<T>; // fonction qui retourne une promesse d'un T 
    delete(id:number):Promise<void>


}