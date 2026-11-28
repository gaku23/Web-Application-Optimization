// Запуск: node battle.js

// Интерполяция (числовая): плавный переход от a к b при t от 0 до 1
const lerp = (a, b, t) => a + (b - a) * t;

// Базовый класс
class Character {
  constructor(name, hp, strength, speed) {
    this.name = name;
    this.maxHp = hp;
    this.hp = hp;
    this.strength = strength;
    this.speed = speed;
  }

  // Наследники переопределяют этот метод (полиморфизм)
  damage() {
    return this.strength;
  }

  attack(target) {
    const dmg = Math.round(this.damage());
    target.hp -= dmg;
    // Интерполяция (строковая): шаблонная строка
    console.log(`${this.name} бьёт ${target.name} на ${dmg} (у него ${Math.max(0, target.hp)} HP)`);
  }
}

// Наследование
class Human extends Character {
  constructor(name) { super(name, 100, 15, 10); }
}

class Elf extends Character {
  constructor(name) { super(name, 80, 12, 18); }
  damage() { // 30% шанс двойного урона
    return Math.random() < 0.3 ? this.strength * 2 : this.strength;
  }
}

class Orc extends Character {
  constructor(name) { super(name, 130, 18, 7); }
  damage() { // чем меньше HP, тем сильнее удар (от x1 до x1.8)
    return this.strength * lerp(1.8, 1, this.hp / this.maxHp);
  }
}

class Dwarf extends Character {
  constructor(name) { super(name, 110, 14, 6); }
  damage() { return this.strength + 3; }
}

// Фабричный метод
function createCharacter(race, name) {
  const races = { human: Human, elf: Elf, orc: Orc, dwarf: Dwarf };
  return new races[race](name);
}

// Битва
const fighters = [
  createCharacter("human", "Артур"),
  createCharacter("elf", "Леголас"),
  createCharacter("orc", "Грош"),
  createCharacter("dwarf", "Торин"),
];

while (fighters.length > 1) {
  fighters.sort((a, b) => b.speed - a.speed); // быстрые ходят первыми
  for (const f of [...fighters]) {
    if (f.hp <= 0) continue;
    const enemies = fighters.filter((e) => e !== f && e.hp > 0);
    if (enemies.length === 0) break;
    f.attack(enemies[Math.floor(Math.random() * enemies.length)]);
  }
  for (let i = fighters.length - 1; i >= 0; i--) {
    if (fighters[i].hp <= 0) {
      console.log(`☠ ${fighters[i].name} повержен`);
      fighters.splice(i, 1);
    }
  }
}

console.log(`\n🏆 Победитель: ${fighters[0].name} (${fighters[0].constructor.name})`);