MinecraftRPG.db

CREATE TABLE Player (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  healthCurrent INTEGER NOT NULL,
  healthMax INTEGER NOT NULL
);

CREATE TABLE Mob (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  healthCurrent INTEGER NOT NULL,
  healthMax INTEGER NOT NULL,
  damage INTEGER NOT NULL
);

CREATE TABLE Weapon (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  damage INTEGER NOT NULL
);

CREATE TABLE Food (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  heal INTEGER NOT NULL
);

INSERT INTO Player(name, icon, healthCurrent, healthMax) VALUES
('Стів', 'Steve', 20, 20),
('Алекс', 'Alex', 20, 20),
('Арі', 'Ari', 20, 20),
('Ефе', 'Efe', 20, 20),
('Кай', 'Kai', 20, 20),
('Макена', 'Makena', 20, 20),
('Нур', 'Noor', 20, 20),
('Сані', 'Sunny', 20, 20),
('Зурі', 'Zuri', 20, 20);

INSERT INTO Mob(name, icon, healthCurrent, healthMax, damage) VALUES
('Зомбі', 'Zombie', 20, 20, 3),
('Скелет', 'Skeleton', 20, 20, 4),
('Відьма', 'Witch', 26, 26, 6),
('Розбійник', 'Pillager', 24, 24, 4),
('Поборник', 'Vindicator', 24, 24, 7),
('Заклинач', 'Evoker', 24, 24, 4),
('Кріпер', 'Creeper', 20, 20, 22),
('Примара', 'Stray', 20, 20, 4),
('Засушень', 'Parched', 16, 16, 4),
('Висушень', 'Husk', 20, 20, 3),
('Болотяник', 'Bogged', 16, 16, 4);

INSERT INTO Weapon(name, icon, damage) VALUES
('Дерев’яний меч', 'Wooden sword', 2),
('Кам’яний меч', 'Stone sword', 3),
('Золотий меч', 'Golden sword', 4),
('Мідний меч', 'Copper sword', 5),
('Залізний меч', 'Iron sword', 6),
('Діамантовий меч', 'Diamond sword', 7),
('Незеритовий меч', 'Netherite sword', 8),
('Дерев’яна сокира', 'Wooden axe', 4),
('Кам’яна сокира', 'Stone axe', 5),
('Золота сокира', 'Golden axe', 6),
('Мідна сокира', 'Copper axe', 7),
('Залізна сокира', 'Iron axe', 8),
('Діамантова сокира', 'Diamond axe', 9),
('Незеритова сокира', 'Netherite axe', 10);

INSERT INTO Food(name, icon, heal) VALUES
('Ламінарія', 'Kelp', 1),
('Буряк', 'Beetroot', 2),
('Картопля', 'Potato', 3),
('Ягода', 'Berry', 4),
('Кавун', 'Melon', 5),
('Морква', 'Carrot', 6),
('Яблуко', 'Apple', 7),
('Хліб', 'Bread', 8),
('Печиво', 'Cookie', 9),
('Мед', 'Honey', 10),
('Гриби', 'Mushrooms', 11),
('Пиріг', 'Pie', 12),
('Торт', 'Cake', 13);