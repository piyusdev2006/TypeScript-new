// Generics are template , they make the code more readable

// example: generics types

/**
 * Wraps any single item into an array of the same type.
 * 
 * @template T - The Type Variable (Placeholder) that automatically captures the input data type.
 * @param item - The input argument of type T.
 * @returns An array containing the single item [T].
 */


//  generic type lgic in function
function wrapInArray<T>(item: T): T[]{
    return [item]
}

// usage
wrapInArray("masala") // string passing
wrapInArray(95) // number passing
wrapInArray({
    flavour : "Ginger"
}) // object passing


// more example: generics
function pair<A, B>(a: A, b: B): [A, B]{
    return [a, b]
}

pair("Hello" , 85)
pair("Hello", "Naveen!")


//  generic interface
interface Box<T>{
    content: T;
}
const numberBox: Box<number> = {
    content: 10
}


// use cases of generics: 1- API response 2- Form state in react

interface ApiResponse<T>{
    status: number,
    data: T
}

const response: ApiResponse<{ data: string }> = {
    status: 200,
    data: {
        data: "success"
    }
}
















// generic ki classes