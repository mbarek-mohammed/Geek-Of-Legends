class Bosses {
    constructor(bname, health, attack) {
        this.name = bname
        this.health = health
        this.maxHealth = health
        this.attack = attack
        this.asked = false
    }
    attackHero(hero) {
        let damage = this.attack
        if (hero.defending) {
            damage *= 0.5
        }
        hero.health -= damage
        console.log(this.name + " attack " + hero.name + " and deals " + damage + " damage");
        console.log(hero.name + " has " + hero.health + " HP");
        if (hero.health <= 0) {
            hero.health = 0
            hero.alive = false
            console.log(hero.name + " is dead");

        }
    }
    checkHealth() {
        console.log(this.name + " HP: " + this.health);
        if (this.health <= this.maxHealth * 0.2 && !this.asked) {
            this.asked = true
            return true
        }
        return false
    }
    askRiddle(heroes) {
        let riddles = [{ question: "49 * 735.8 /555 ", answer: "1" }, { question: "44 + 55 + 66 + 83 + 19 + 75", answer: "1" }, { question: "4* 86 * 42 * 8", answer: "1" }, { question: "What does Math.floor(1.3 * 10) return?", answer: "1" }, { question: "What does Math.floor(2.3 * 10) return?", answer: "1" }]
        let random = Math.floor(Math.random() * riddles.length)
        let selected = riddles[random]
        console.log(this.name + " asks a riddle");
        console.log(selected.question);
        for (let i = 1; i <= 3; i++) {
            // let x=prompt(selected.question)
            let answer = prompt(selected.question +"  attempt " + i + "/3:")
            answer = (answer || "").toLocaleLowerCase().replace(/\s/g, "")
            if (answer.includes(selected.answer)) {
                console.log("Correct answer");
                console.log("The heroes defeated " + this.name );
                this.health = 0
                return true
            } else {
                console.log("Wrong answer");
                if (i < 3) {
                    console.log((3 - i) + " attempts remaining");
                }
            }
        }
        console.log("The heroes failed");
        for (let hero of heroes) {
            hero.health = 0
            hero.alive = false
            console.log(hero.name + " died");
        }
        return false
    }
}


class Hero {
    constructor(hname, health, attack) {
        this.name = hname
        this.health = health
        this.attack = attack
        this.baseAttack = attack
        this.alive = true
        this.defending = false
        this.agro = 1
        this.baseArgo=1
    }
    attackAction() {
        this.attack *= 1
        this.health *= 0.75
        this.defending = false
        this.agro = this.baseArgo
        console.log(this.name + " chooses attack");
        console.log(this.name + " attack increases");

    }
    defense() {
        this.attack *= 0.5
        this.health *= 2.5
        this.defending = true
        this.agro = this.baseArgo * 2
        console.log(this.name + " chooses defense");
        console.log(this.name + " protects himself");

    }
    resetAction() {
        this.attack = this.baseAttack
        this.defending = false
        this.agro = this.baseArgo
    }
}


class Warrior extends Hero {
    constructor(hname, health, attack) {
        super(hname, health, attack)
        this.ragePoints = 0
    }
    attackBoss(boss) {
        this.ragePoints++
        let damage = this.attack
        console.log(this.name + " gains 1 rage point");
        console.log("Rage: " + this.ragePoints);
        if (this.ragePoints === 4) {
            damage *= 1.25
            console.log(this.name + " activates RAGE");
            console.log("Bonus damage: " + parseInt(damage));
            this.ragePoints = 0
        }
        boss.health -= damage
        console.log(this.name + " attacks " + boss.name + " and deals " + parseInt(damage) + " damage");

    }
}

class Mage extends Hero {
    constructor(hname, health, attack) {
        super(hname, health, attack)
        this.mana = [7, 9, 11][Math.floor(Math.random() * 3)]
        console.log(this.name + " has " + this.mana + " mana ");

    }
    attackBoss(boss) {
        if (this.mana < 2) {
            console.log(this.name + " has no mana");
            console.log(this.name + " skips this turn");
            this.mana += 7
            console.log(this.name + " recovers 7 mana");
            return
        }
        this.mana -= 2
        boss.health -= this.attack
        console.log(this.name + " uses magic");
        console.log(this.name + " deals " + parseInt(this.attack) + " damage");
        console.log("mana remaining: " + this.mana);

    }
}

class Archer extends Hero {
    constructor(hname, health, attack) {
        super(hname, health, attack)
        this.arrows = [7, 8, 9, 10, 11][Math.floor(Math.random() * 5)]
        console.log(this.name + " has " + this.arrows + " arrows ");

    }
    attackBoss(boss) {
        if (this.arrows < 2) {
            console.log(this.name + " has no arrows");
            console.log(this.name + " skips this turn");
            this.arrows += 6
            console.log(this.name + " recovers 6 arrows");
            return
        }
        this.arrows -= 2
        boss.health -= this.attack
        console.log(this.name + " shoots " + boss.name);
        console.log(this.name + " deals " + parseInt(this.attack) + " damage");
        this.recoverArrow()
    }
    recoverArrow() {
        this.arrows++
        console.log(this.name + " recovers 1 arrow");
        console.log("Arrows remaining " + this.arrows);

    }
}
let bosses = [new Bosses("Sauron", 800, 45), new Bosses("Chronos", 1000, 55), new Bosses("Lilith", 1200, 65)]
let boss = bosses[Math.floor(Math.random() * bosses.length)]
console.log("Your enemy is " + boss.name);
console.log("Boss HP: " + parseInt(boss.health));
console.log("Boss attack: " + parseInt(boss.attack));
let warriorName = prompt("Warrior name: ")
let mageName = prompt("Mage name: ")
let archerName = prompt("Archer name: ")

let totalHealth = 900
let totalAttack = 150
console.log("Total HP points: " + parseInt(totalHealth));
console.log("Total attack points: " + parseInt(totalAttack));
function getNumber(message, max) {
    let number
    do {
        number = Number(prompt(message))
        if (!Number.isInteger(number) || number <= 0 || number > max) {
            console.log("Invalid number! Try again.");

        }
    } while (!Number.isInteger(number) || number <= 0 || number > max);
    return number
}
let warriorHealth = getNumber("Warrior HP: ", totalHealth - 2);
let remainingHealth = totalHealth - warriorHealth;
let mageHealth = getNumber("Mage HP: ", remainingHealth - 1);
remainingHealth -= mageHealth;
let archerHealth = remainingHealth;
let warriorAttack = getNumber("Warrior attack: ", totalAttack - 2);
let remainingAttack = totalAttack - warriorAttack;
let mageAttack = getNumber("Mage attack: ", remainingAttack - 1);
remainingAttack -= mageAttack;
let archerAttack = remainingAttack;
let warrior = new Warrior(warriorName, warriorHealth, warriorAttack)
let mage = new Mage(mageName, mageHealth, mageAttack)
let archer = new Archer(archerName, archerHealth, archerAttack)
let heroes = [warrior, mage, archer]
console.log("your team is ready");
let stance = (prompt("khtar chno nghiti dir: attack / defense / normal") || "").toLocaleLowerCase().trim()
while (!["attack", "defense", "normal"].includes(stance)) {
    stance = (prompt("wa sahbi 3zal wahda mn hado: attack / defense / normal") || "").toLocaleLowerCase().trim()


}
console.log("yor team chooses " + stance);
for (let hero of heroes) {
    if (stance === "attack") {
        hero.attack *= 1.4
        hero.health *= 0.75
    } else if (stance === "defense") {
        hero.attack *= 0.5
        hero.health *= 2.5
        hero.agro *= 2
    }
    hero.baseAttack = hero.attack
    hero.baseArgo=hero.agro
    console.log(hero.name + " HP: " + parseInt(hero.health));
    console.log(hero.name + " attack: " + parseInt(hero.attack));




}
function chooseAction(hero) {
    let action = (prompt(hero.name + " : attack or defense") || "").toLocaleLowerCase().trim()
    while (action !== "attack" && action !== "defense") {
        action = (prompt("wa sahbi 3zal wahda mn hado: attack / defense ") || "").toLocaleLowerCase().trim()
    }
    if (action === "attack") {
        hero.attackAction()
    } else {
        hero.defense()

    }
}
function chooseRandomHero(aliveHeroes) {
    let totalWeight = 0
    for (let hero of aliveHeroes) {
        totalWeight += hero.agro

    }
    let random = Math.random() * totalWeight
    for (let hero of aliveHeroes) {
        random -= hero.agro
        if (random <= 0) {
            return hero
        }
    }
    return aliveHeroes[0]
}
let turn = 1
console.log("---------------------");

console.log("lmdarba ghadi tbdaaa");
while (boss.health > 0) {
    console.log("turn : " + turn);
    let aliveHeroes = heroes.filter(hero => hero.alive)
    if (aliveHeroes.length === 0) {
        break
    }
    for (let hero of heroes) {
        if (!hero.alive || boss.health <= 0) {
            continue
        }
        chooseAction(hero)
        if (hero instanceof Warrior) {
            hero.attackBoss(boss)
        } else if (hero instanceof Mage) {
            hero.attackBoss(boss)

        } else if (hero instanceof Archer) {
            hero.attackBoss(boss)

        }
        console.log(boss.name + " HP: " + boss.health);
        if (boss.health <= 0) {
            break
        }
        if (boss.checkHealth()) {
            boss.askRiddle(heroes)
            break
        }
    }
    if (boss.health <= 0) {
        break
    }
    aliveHeroes = heroes.filter(hero => hero.alive)
    if (aliveHeroes.length === 0) {
        break
    }
    let target = chooseRandomHero(aliveHeroes)
    console.log(boss.name + " choose " + target.name);
    boss.attackHero(target)
    for (let hero of heroes) {
        hero.resetAction()
    }
    turn++

}
console.log("--------game result-----");
if (boss.health <= 0) {
    console.log("mbroooook 3lik rak rbahti ");
    console.log("The heroes rabho " + boss.name);

} else {
    console.log("rakom khsarto");
    console.log(boss.name + " rak rbahti");

}
console.log("----------");
for (let hero of heroes) {
    console.log(hero.name + "  final HP:  " + parseInt(hero.health));
    console.log(hero.name +   "status:  " + (hero.alive ? "alive" : "dead"));

}
console.log("--------");
console.log("boss: " + boss.name);
console.log("boss HP: " + parseInt(boss.health));
console.log("total turn: " + turn);
console.log("safi salina");





































