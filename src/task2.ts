document.write('<h1>Задача 2</h1>')
document.write('<h2>Створити службове авто (водій, марка, номер). Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

      class ServiceCar {
        static uniqueInstance: ServiceCar
        driversList!: string[]
        car!: { brand: string; number: string }
        serviceCarData!: { brand: string; number: string; driver: string }

        constructor(driversList: string[], car: { brand: string; number: string }) {
          //--- якщо раніш вже створювали об"єкт і його адреса є у ServiceCar.uniqueInstance, то повертаємо адресу цього об"єкта
          if (ServiceCar.uniqueInstance) return ServiceCar.uniqueInstance

          //---- створення об"єкта
          this.driversList = driversList
          this.car = car
          this.serviceCarData = this.getObjectCar()
          //----- запам"ятовумо адресу об"єкта у статичному полі uniqueInstance
          ServiceCar.uniqueInstance = this
        }

        getRandomDriver(): string {
          let randIndex: number = Math.floor(Math.random() * this.driversList.length)
          return this.driversList[randIndex]
        }

        getObjectCar(): { brand: string; number: string; driver: string } {
         return Object.assign(this.car, { driver: this.getRandomDriver() })
        }

        toString(): string {
          return `${ServiceCar.uniqueInstance.car.brand} - ${ServiceCar.uniqueInstance.car.number} - ${ServiceCar.uniqueInstance.serviceCarData.driver}`
        }
      }

      //-----------
      const driversList: string[] = ['Peter', 'Ivan', 'Maxim']
      const car: { brand: string; number: string } = {brand: 'BMW', number: 'AB1290'}

      const serviceCar1: ServiceCar = new ServiceCar(driversList, car)
      const serviceCar2: ServiceCar = new ServiceCar(driversList, car)
      const serviceCar3: ServiceCar = new ServiceCar(driversList, car)

      console.log(serviceCar1)
      console.log(serviceCar2)
      console.log(serviceCar3)
}