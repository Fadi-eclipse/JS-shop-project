class Car {
  #brand;
  #model;
  #speed = 0;
  isTrnukOpen = false;

  constructor(brand, model) {
    this.#brand = brand;
    this.#model = model;
  }

  go() {
    this.#speed <= 200 && !this.isTrnukOpen
      ? (this.#speed += 5)
      : console.log("speed limit exceeded or trunk is open");
  }
  brake() {
    this.#speed > 0 ? (this.#speed -= 5) : console.log("The car is not moving");
  }
  openTrunk() {
    this.#speed > 0
      ? console.log("Cant open trunk while the car is moving")
      : (this.isTrnukOpen = true);
  }

  closeTrunk() {
    this.isTrnukOpen = false;
  }
  getBrand() {
    return this.#brand;
  }
  getModel() {
    return this.#model;
  }
  getSpeed() {
    return this.#speed;
  }

  displayInfo() {
    console.log(
      `${this.#brand} ${this.#model}  speed: ${this.#speed} km/h || ${this.isTrnukOpen ? "Trunk is open" : "Trunk is closed"}`,
    );
  }
}

class RaceCar extends Car {
  accelration;
  speed = this.getSpeed();

  constructor(brand, model, acc) {
    super(brand, model);
    this.accelration = acc;
  }

  go() {
    this.speed <= 300
      ? (this.speed += this.accelration)
      : console.log("speed limit exceeded");
  }

  openTrunk() {}
  closeTrunk() {}

  displayInfo() {
    console.log(
      `${this.getBrand()} ${this.getModel()}  speed: ${this.speed} km/h`,
    );
  }
}

const car1 = new Car("Toyota", "Corolla");
const car2 = new Car("Tesla", "Model 3");
const blazer = new RaceCar("McLaren", "F1", 20);
console.log(car1);
console.log(car2);

car1.openTrunk();

car2.openTrunk();
car2.closeTrunk();

car2.go();

car1.displayInfo();
car2.displayInfo();
blazer.go();
blazer.displayInfo();

export default Car;
