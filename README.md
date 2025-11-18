


প্রশ্ন: What are some differences between interfaces and types in TypeScript?


আমরা এতদিন javscript দিয়ে কাজ করেছি । একটা প্রজেক্টে করেছি কিন্তু বোঝার উপায় ছিলনা কিভাবে কোথায় Error হয়েছে যখন ডেপলয় করতাম বা Run করতাম তখন হঠাৎ করে Error এসে ধরা দেয় । কিন্তু এখন আর সেইদিন নেই কারণ আমরা এখন typscript শিখে গেছি । যেখানে কোড করার সাথেই সাথেই বলে দিবে কোথায় Error হয়েছে। 
আবার এই typescript এর মধ্যেও টাইপ ডিক্লেয়ার করার অনেক পদ্ধতি আছে। আজকে আমরা সেরকম দুইটা বিষয়ের পার্থক্য দেখবো । 1. type এবং 2. interface


Interface vs Types এর পার্থক্য

TypeScript এ আমরা object structure define করার জন্য interface বা type alias ব্যবহার করতে পারি। তবে এদের মধ্যে কিছু গুরুত্বপূর্ণ পার্থক্য আছে:

Interface:

সাধারণত object structure, class implement, function signature define করার জন্য

extends ব্যবহার করে interface extend করা যায়

একই নামের interface multiple বার declare করলে merge হয়


উদাহরণ:

interface Person {
  name: string;
  age: number;
}

interface Person {
  gender: string;
}

এখন Person interface এর properties: name, age, gender



UseCase: Library , class constructor এর ক্ষেত্রে interface ব্যবহার করা ভালো । 


Types :

Primitive type, union, tuple, object সবই define করা যায় । 

Type alias union বা intersection type ব্যবহার করে extend করা যায় । 

একই নামের interface multiple বার declare করলে merge হয় না । 

একই নামের type declare করলে error দেয়।

Type alias class implement করতে পারবে না।

উদাহরণ:

type User = {
  name: string;
  age: number;
};

 type User = { gender: string };  Error


 UseCase : Union, Primitive , tuple এগুলোর ক্ষেত্রে types ব্যবহার করাই ভালো । 






 <!--  -->



প্রশ্ন: Explain the difference between any, unknown, and never types in TypeScript.

 TypeScript আমাদের type safety দেয়, যা কোডকে আরও predictable এবং bug-free রাখে। এর মধ্যে কিছু বিশেষ টাইপ আছে, যেমন any, unknown, এবং never। এই তিনটি টাইপ নিয়ে আমরা অনেক সময় কনফিউজড হয়ে যাই । এই ব্লগে আমরা  এগুলোর  ব্যবহার, পার্থক্য এবং উদাহরণসহ আলোচনা করব।

1. any টাইপ

any টাইপ  একটি variable তৈরি করে যা যে কোনো ধরনের মান নিতে পারে। TypeScript এ type checking এ bypass করে।

কেন ব্যবহার করা হয়: 
যখন আমরা JavaScript থেকে TypeScript এ migrate করি বা variable এর type আগে থেকে জানা না থাকে তখন এটি ব্যবহার করতে হয়।

উদাহরণ:
let data: any;

data = 10;       
data = "hello";  
data = true;     


সুবিধা:

flexible
কোনো type error দেখায় না।

অসুবিধা:

Type safety হারায় 
ভুল কোডও compile হয়ে যাবে।
বড় প্রজেক্টে ব্যবহার এড়িয়ে চলাই ভালো।


useCase :
Quick prototyping
External library থেকে আসা unknown data
পুরনো JS কোড TypeScript এ migrate করা



2. unknown টাইপ:

unknown টাইপও যে কোনো value রাখতে পারে, কিন্তু তোমাকে type check করতে হবে তার উপর operations করার আগে।

কেন ব্যবহার হয়:
any এর মতো flexibility দরকার কিন্তু type safety রাখতে চায়।

উদাহরণ:
let value: unknown;

value = 10;
value = "hello";

 Error: Object is of type 'unknown'
 console.log(value.toUpperCase());

Type check করলে কাজ করবে
if (typeof value === "string") {
  console.log(value.toUpperCase());  HELLO
}



সুবিধা:

Flexible এবং Type-safe।
ভুল value ব্যবহার করলে compile-time error দেয়।


UseCase: 
User input handle করা
API response যেটার type নিশ্চিত নয়
Library / 3rd party data type-safe ব্যবহার করা





3. never টাইপ

never টাইপ নির্দেশ করে যে এই value কখনো আসবে না।

কেন ব্যবহার হয়:

এমন function যেখানে return হয় না
exhaustive type checking




উদাহরণ : 

Function যা কখনো return করবে না
function throwError(message: string): never {
  throw new Error(message);
}

এই function normalভাবে কখনো return করবে না।

এখানে never ব্যবহার করলে নতুন case না থাকলে compile-time error দেখাবে।

useCase: 
Error handling function যা normal return করবে না
Type-safe exhaustive checking (switch statements, union types)