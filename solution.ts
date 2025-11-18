



const formatValue = (value: string | number | boolean): string | number | boolean =>{

    if(typeof value === "string"){
        return value.toUpperCase();
    }

    if(typeof value === "number"){
        return value * 10;
    }

    if(typeof value === "boolean"){
        return !value;1
    }


    return value;

}





const getLength = (value:string | any[] ): number =>{


    if(typeof value === "string"){
        return value.length;
    }

    if(Array.isArray (value)){
        return value.length;
    }


    return value;

    

}





class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

const person1 = new Person('John Doe', 30);










type item = {
    title: string,
    rating: number,
};


const books = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];

const filterByRating = (items: item[]): item[] =>{


   const result= items.filter(item => item.rating >= 4)

    return result;
}








type user ={

    id: number,
    name: string, 
    email: string,
    isActive: boolean,
}

const users = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
  { id: 3, name: 'Farhan', email: 'rumi@example.com', isActive: true },
  { id: 3, name: 'Khalid', email: 'rumi@example.com', isActive: false },
];



const filterActiveUsers = (users: user[]): user[]=>{

    const activeUsers = users.filter(user=> user.isActive)


    return activeUsers;
}










interface Book {
    title: string,
    author: string,
    publishedYear: number, 
    isAvailable: boolean
}


const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};


const printBookDetails = (value: Book): void =>{

const available = value.isAvailable ? "yes" : "No";

console.log(`title:${value.title}, author:${value.author}, publishedYear:${value.publishedYear}, isAvailable:${available}`);


}











type arrays = string | number;


const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];



const getUniqueValues = (array1 : arrays[], array2: arrays[]): arrays[] =>{
    const result: arrays[] = [];




    for(let i = 0; i<array1.length; i++){
        let exists = false; 

        for(let k = 0; k< result.length; k++){
            if(array1[i]! === result[k]!){
                exists = true;
                break;
            }
        }

        if (!exists){
            result.push(array1[i]!);
        }
    }

    for(let i=0; i<array2.length; i++){

        let exists = false;

        for(let k = 0; k<result.length; k++){
            if(array2[i]! === result[k]!){
                exists = true;
                break;
            }
        }

        if(!exists){
            result.push(array2[i]!);
        }
    }

    return result;
}











type product= {
    name: string;
    price: number;
    quantity:number;
    discount?: number;
};

const products: product[] = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];


const calculateTotalPrice =( products: product[]): number => {


    const totalPrice = products.reduce((total, product) => {

        const {price, quantity, discount} = product;

        const realPrice = price * quantity;

        const discountPrice = discount ? realPrice -(realPrice * discount) / 100 : realPrice;

        return total + discountPrice;
    },0);

    return totalPrice;

    
};

























