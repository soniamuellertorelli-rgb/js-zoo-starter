//starter code
// python -m http.server


function run() {
  let tigger = new Tiger("Tigger");
  tigger.eat("meat");
  tigger.eat("kibble")
  let pooh = new Bear("Pooh");
  pooh.eat("fish");
  pooh.eat("meat");
  let rarity = new Unicorn("Rarity")
  rarity.eat("marshmellows");
  let gemma = new Giraffe("Gemma");
  gemma.eat("leaves");
  let stinger = new Bee("Stinger");
  stinger.eat("pollen");


}

class Animal {
  constructor(name, favoriteFood) {
    this.name = name;
    this.favoriteFood = favoriteFood;
  }
  eat(food) {
    console.log(this.name + " eats " + food);
    if (this.favoriteFood == food) {
      console.log("YUM " + this.name + " want's more " + food);
    } else {
      this.sleep();
    }
  }
}


class Tiger extends Animal {

  constructor(name) {
    super(name, "meat");
  }
  sleep() {
    console.log(this.name + " sleeps for 8 hours");
  }

}


class Bear extends Animal {
  constructor(name) {
    super(name, "fish");
  }

  sleep() {
    console.log(this.name + " hibernates for 4 months");
  }
}

class Unicorn extends Animal {
  constructor(name) {
    super(name, "marshmellows");
  }
  eat(food) {
    console.log(this.name + " eats " + food);
    if (food == "marshmellows") {
      console.log("YUM " + this.name + " wants more " + food);
      this.sleep();
    }
  }

  sleep() {
    console.log(this.name + " sleeps in a cloud");
  }
}

class Giraffe extends Animal {
  constructor(name) {
    super(name, "leaves");
  }
  eat(food) {
    console.log(this.name + " eats " + food);
    if (food == "leaves") {
      console.log("YUM " + this.name + " want's more " + food);
      this.sleep();
    }
    if (food != "leaves") {
      console.log("YUCK " + this.name + " will not eat " + food);
    }
  }
  sleep() {
    console.log(this.name + " sleeps for 8 hours");
  }
}

class Bee extends Animal {
  constructor(name) {
    super(name, "pollen");
  }

  eat(food) {
    console.log(this.name + " eats " + food);
    if (food == "pollen") {
      console.log("YUM " + this.name + " want's more " + food);
      this.sleep();
    }
    if (food != "pollen") {
      console.log("YUCK " + this.name + " will not eat " + food);
    }
  }
  sleep() {
    console.log(this.name + " never sleeps");
  }
}

class Zookeeper {
  constructor(name) {
    this.name = "Zoe";
  }
  feedAnimals(animals, food) {
    console.log(this.name + " is feeding " + food + animals.length + " animals ");
  }
  eat(food){
    animals.forEach(animal => {
  animal.eat(food);
});

  }
}
