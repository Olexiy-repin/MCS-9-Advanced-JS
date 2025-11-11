/*
TODO: Виконуй завдання в декілька етапів.
TODO:
TODO: 1 Завдання.
TODO: Створи клас User, який має:
TODO:   - поля: firstName: string, email: string
TODO:   - метод: getInfo(): string, який повертає рядок "Name: {firstName}, Email: {email}"
TODO:
TODO: 2 Завдання.
TODO: Зроби поле email приватним. Додай:
TODO:   - гетер email();
TODO:   - сетер email(newEmail: string);
TODO:
TODO: 3 Завдання.
TODO: Створи клас Admin, що наслідує User, і додає:
TODO:   - поле role: string;
TODO:   - перевизначений метод getInfo(), який додає "Role: {role}".
*/

class User {
  public firstName: string;
  private _email: string;

  constructor(username: string, userEmail: string) {
    // let this = {};
    this.firstName = username;
    this._email = userEmail;
    // return this;
  }

  public getInfo(this: User): string {
    return `Name: ${this.firstName}, Email: ${this._email}`;
  }

  get email() {
    return this._email;
  }

  set email(newEmail) {
    this._email = newEmail;
  }
}

class Admin extends User {
  private _role: string = 'admin';

  public getInfo() {
    return super.getInfo() + `, Role: ${this._role}`;
  }
}

const user = new User('Oleksii', 'test@gmail.com');

console.log(user);
console.log(user.getInfo());
console.log(user.email);
user.email = 'pe@rivoboh.kw';
console.log(user.email);

const admin = new Admin('Cynthia', 'ijule@cib.ae');

console.log(admin);
console.log(admin.getInfo());
