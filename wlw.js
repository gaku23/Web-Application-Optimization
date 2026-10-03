function createCharacter (race) {
    let essence = {
            race: "essence",
            height : 1,
            width : 1,
            speed : 1,
            power : 1,
            hp : 1,
            weapon: "sword"
        }
    if(race == 'human'){
        human = Object.create(essence);
        human.race = "human";
        human.height = 180;
        human.width = 70;
        human.speed = 5;
        human.power = 5;
        human.hp = 100;
        return human
    } else if(race == "orc"){
        orc = Object.create(essence);
        orc.race = "orc";
        orc.height = 250;
        orc.width = 150;
        orc.speed = 2;
        orc.power = 10;
        orc.hp = 200;
        return orc
    } else if(race == "elf"){
        elf = Object.create(essence);
        elf.race = "elf";
        elf.height = 190;
        elf.width = 70;
        elf.speed = 8;
        elf.power = 5;
        elf.hp = 80;
        return elf
    } else if(race == "dwarf"){
        dwarf = Object.create(essence);
        dwarf.race = "dwarf";
        dwarf.height = 130;
        dwarf.width = 70;
        dwarf.speed = 3;
        dwarf.power = 8;
        dwarf.hp = 130;
        return dwarf
    } else console.log("race is undefiend")
}

function fight1(race1, race2){
    let count1;
    let count2;
    for(let i = 0; race1.hp > 0; i++){
        race1.hp - race2.power
        count1 = i
    }
    for(let i = 0; race2.hp > 0; i++){
        race2.hp - race1.power
        count2 = i
    }
    if(count1 > count2) return winner1 = race1;
    else return winner1 = race2;
}
function fight2(race3, race4){
    let count1;
    let count2;
    for(let i = 0; race3.hp > 0; i++){
        race3.hp - race4.power
        count1 = i
    }
    for(let i = 0; race4.hp > 0; i++){
        race4.hp - race3.power
        count2 = i
    }
    if(count1 > count2) return winner2 = race3;
    else return winner2 = race4;
}
function fight3(){
    let count1;
    let count2;
    for(let i = 0; winner1.hp > 0; i++){
        winner1.hp - winner2.power
        count1 = i
    }
    for(let i = 0; winner2.hp > 0; i++){
        winner2.hp - winner1.power
        count2 = i
    }
    if(count1 > count2) return totalWinner = winner1;
    else return totalWinner = winner2;
}

createCharacter('human')
createCharacter('orc')
createCharacter('elf')
createCharacter('dwarf')

fight1('human', 'elf')
fight2('orc', 'dwarf')
console.log(fight3())