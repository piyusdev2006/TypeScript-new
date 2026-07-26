// using web Request in typescript using fetch api

interface ReqData {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const fetchRequest = async () => {
  try {
    const response  = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // standard way of taking response data in typescript using fetch api
      const data : ReqData = await response.json();
    return data;
  } catch (error : any) {
    console.error("Error message: ", error.message);
  }
}; 