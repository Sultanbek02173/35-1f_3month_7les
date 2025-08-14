let obj = {
    name: 'Joker',
    age: 25,
    merried: false,
    work: {
        lat: 113,
        street: 'Wolf'
    }
}

let num = 45;

num += 'asdsa 45 true underfind'

console.log(obj.age);
console.log(obj.work.street);

let name = 'sac'

class Person{
    name = 'Nursultan';
    age = 40;
    #password = 'ascas23432';
    static statAge = 75;

    constructor(name, age, password){
        this.name = name;
        this.age = age;
        this.#password = this.#checkPassword(password);
    }

    // Метод это функция что находится внутри объекта
    print(){
        return this.name;
    }

    show(){
        return `Password: ${this.#password}`
    }

    static showStat(){
        return this.statAge
    }

    #checkPassword(password){
        if((password + '').length < 8){
            console.log('Your password not correct. Your password: NewPassword');
            return 'NewPassword'
        }
        else{
            return password;
        }
    }

    get password(){
        return this.#password;
    }

    set password(password){
        this.#password = password;
    }
}

let user = new Person('Kuma', 20, 'NewPassword');


console.log(Person.statAge);
console.log(Person.showStat());

console.log(user.name);
console.log(user.print());
console.log(user.show());
user.password = 'changePassword';
console.log(user.password);

// const foo = () => {
//     return "Hello"
// }

// console.log(foo());


class Boy extends Person{
    curs = 8;
    
    constructor(name, age, password, curs){
        super(name, age, password)
        this.curs = curs
    }

    showCurs(){
        return this.curs
    }
}

let schoolBoy = new Boy('Londred', 60, 'MyPassword1230', 10)

console.log(schoolBoy);
console.log(schoolBoy.showCurs());
