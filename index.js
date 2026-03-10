
class Pet {

    constructor(name,animalType) {
        
        this.name = name
        this.animalType = animalType
        this.energy = 50
        this.fullness = 50
        this.happiness = 50
        this.timer()

    }
    
    timer(){

        setInterval(() => {
    
            this.energy -= 10
            this.fullness -= 10
            this.happiness -= 10
    
            if(this.energy < 0) this.energy = 0
            if(this.fullness < 0) this.fullness = 0
            if(this.happiness < 0) this.happiness = 0

            if(this.energy === 0 || this.fullness === 0 || this.happiness === 0){

                console.log("Your pet died 💀")
                clearInterval(this.interval)

            }
    
            console.log(this)
    
        }, 4000)

        
    }

  play() {
    this.happiness += 30;
    this.energy -= 10;
    this.fullness -= 10;
    this.keepStatsInRange();
    this.checkPetAlive();
    return "You played with " + this.name + ".";
  }

  nap() {
    this.energy += 40;
    this.fullness -= 10;
    this.happiness -= 10;
    this.keepStatsInRange();
    this.checkPetAlive();
    return "You took a nap with " + this.name + ".";
  }

  eat() {
    this.fullness += 30;
    this.happiness -= 5;
    this.energy -= 15;
    this.keepStatsInRange();
    this.checkPetAlive();
    return "You ate some food with " + this.name + ".";
  }

  



        

     

    }

        
    

    

   

   

  


