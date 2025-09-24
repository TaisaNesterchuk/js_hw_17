"use strict";
document.write('<h1>Задача 2</h1>');
document.write('<h2>Створити службове авто (водій, марка, номер). Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.</h2>');
document.write('<hr>');
if (confirm('Почати тестування?')) {
    class ServiceCar {
        constructor(driversList, car) {
            //--- якщо раніш вже створювали об"єкт і його адреса є у ServiceCar.uniqueInstance, то повертаємо адресу цього об"єкта
            if (ServiceCar.uniqueInstance)
                return ServiceCar.uniqueInstance;
            //---- створення об"єкта
            this.driversList = driversList;
            this.car = car;
            this.serviceCarData = this.getObjectCar();
            //----- запам"ятовумо адресу об"єкта у статичному полі uniqueInstance
            ServiceCar.uniqueInstance = this;
        }
        getRandomDriver() {
            let randIndex = Math.floor(Math.random() * this.driversList.length);
            return this.driversList[randIndex];
        }
        getObjectCar() {
            return Object.assign(this.car, { driver: this.getRandomDriver() });
        }
        toString() {
            return `${ServiceCar.uniqueInstance.car.brand} - ${ServiceCar.uniqueInstance.car.number} - ${ServiceCar.uniqueInstance.serviceCarData.driver}`;
        }
    }
    //-----------
    const driversList = ['Peter', 'Ivan', 'Maxim'];
    const car = { brand: 'BMW', number: 'AB1290' };
    const serviceCar1 = new ServiceCar(driversList, car);
    const serviceCar2 = new ServiceCar(driversList, car);
    const serviceCar3 = new ServiceCar(driversList, car);
    console.log(serviceCar1);
    console.log(serviceCar2);
    console.log(serviceCar3);
}
