/*
 * Формат JSON
 *
 * - Метод JSON.stringify(value)
 * - Метод JSON.parse(value)
 * - Перетворення функцій
 */

//~ метод JSON.parse()

// const user = '{"firstName":"Oleksii","lastName":"Repin","age":30}';

// console.log(user);

// console.log(JSON.parse(user));
// console.log(String(user));
// console.log(user.toString());

//~ метод JSON.stringify()
// const user = {
//   firstName: 'Oleksii',
//   lastName: 'Repin',
//   age: 30,

//   getFullName() {
//     return `${this.firstName} ${this.lastName}`;
//   },
// };

// console.log(user);

// const userJson = JSON.stringify(user);

// console.log(userJson);

// const users = [
//   {
//     firstName: 'Oleksii',
//     lastName: 'Repin',
//     age: 30,
//   },
//   {
//     firstName: 'Norman',
//     lastName: 'Fleming',
//     age: 22,
//   },
//   {
//     firstName: 'Ronnie',
//     lastName: 'Lane',
//     age: 19,
//   },
// ];

// console.log(users);

// const usersJson = JSON.stringify(users);

// console.log(usersJson);

/*
 * Конструкція try...catch для обробки помилок
 */

// console.log('Start!');

// try {
//   console.log(JSON.parse('{firstName: "Oleksii"}'));
// } catch (err) {
//   console.log(err);
// }

// console.log('End!');
