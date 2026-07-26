// .d.ts :- type declaration file in typescript , it contains only type declaration and no implementation like interfaces, types, enums, etc. It is used to provide type information about a module or library to TypeScript compiler. It helps in type checking and autocompletion in IDEs.


// webRequest : axios provides webRequest method to make HTTP requests. It is a promise-based HTTP client for the browser and node.js. It provides an easy-to-use API to send asynchronous HTTP requests to REST endpoints and perform CRUD operations. It supports request and response interceptors, automatic transforms for JSON data, and more.


// how to use webRequest in typescript using axios library
// * Better way to use webRequest in typescript using axios library with type declaration file
 
import axios from 'axios';
import type { AxiosResponse } from 'axios';

interface ReqData{
    userId: number;
    id: number;
    title: string;
    body: string;
}

// const webRequest = async (url: string): Promise<AxiosResponse<ReqData>> => { }
const webRequest = async () => { 
    try {
        const response: AxiosResponse<ReqData> = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
        return response;
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error message: ', error.message);
            if (error.response) {
                console.error('Error response data: ', error.response.data);
                console.error('Error response status: ', error.response.status);
            }
        }
    }
}
   
/**
 
 * {
  "userId": 1,

  "id": 1,

  "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
   
  "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
}
 */