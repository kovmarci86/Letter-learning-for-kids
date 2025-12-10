
const textBox = document.getElementById('text-box');
const hiddenInput = document.getElementById('hidden-input');
const overlay = document.getElementById('overlay');
const resetButton = document.getElementById('reset-button');
const printButton = document.getElementById('print-button');
const langSelect = document.getElementById('lang-select');
const sayExamplesCheckbox = document.getElementById('say-examples-checkbox');

const translations = {
    'en-US': {
        'Backspace': 'Backspace',
        'Enter': 'Enter'
    },
    'hu-HU': {
        'Backspace': 'Törlés',
        'Enter': 'Enter'
    },
    'es-ES': {
        'Backspace': 'Retroceso',
        'Enter': 'Enter'
    },
    'fr-FR': {
        'Backspace': 'Effacer',
        'Enter': 'Entrée'
    },
    'de-DE': {
        'Backspace': 'Rücktaste',
        'Enter': 'Eingabetaste'
    },
    'it-IT': {
        'Backspace': 'Cancella',
        'Enter': 'Invio'
    },
    'pt-PT': {
        'Backspace': 'Apagar',
        'Enter': 'Enter'
    },
    'ru-RU': {
        'Backspace': 'Стереть',
        'Enter': 'Ввод'
    },
    'ja-JP': {
        'Backspace': 'バックスペース',
        'Enter': 'エンター'
    },
    'ko-KR': {
        'Backspace': '백스페이스',
        'Enter': '엔터'
    },
    'zh-CN': {
        'Backspace': '退格',
        'Enter': '输入'
    }
};

const exampleWords = {
    'en-US': {
        'A': ['Apple', 'Ant', 'Airplane'],
        'B': ['Ball', 'Banana', 'Boat'],
        'C': ['Cat', 'Car', 'Computer'],
        'D': ['Dog', 'Duck', 'Dolphin'],
        'E': ['Elephant', 'Egg', 'Earth'],
        'F': ['Fish', 'Frog', 'Flower'],
        'G': ['Giraffe', 'Goat', 'Guitar'],
        'H': ['Horse', 'House', 'Hat'],
        'I': ['Ice cream', 'Igloo', 'Island'],
        'J': ['Jellyfish', 'Jacket', 'Juice'],
        'K': ['Kangaroo', 'Kite', 'Key'],
        'L': ['Lion', 'Lemon', 'Lamp'],
        'M': ['Monkey', 'Moon', 'Mountain'],
        'N': ['Nose', 'Nest', 'Notebook'],
        'O': ['Octopus', 'Orange', 'Ocean'],
        'P': ['Penguin', 'Piano', 'Pizza'],
        'Q': ['Queen', 'Quilt', 'Question'],
        'R': ['Rabbit', 'Rainbow', 'Robot'],
        'S': ['Sun', 'Snake', 'Star'],
        'T': ['Tiger', 'Train', 'Tree'],
        'U': ['Umbrella', 'Unicorn', 'Universe'],
        'V': ['Violin', 'Volcano', 'Vase'],
        'W': ['Whale', 'Watermelon', 'Window'],
        'X': ['Xylophone', 'X-ray'],
        'Y': ['Yak', 'Yoyo', 'Yarn'],
        'Z': ['Zebra', 'Zoo', 'Zipper']
    },
    'hu-HU': {
        'A': ['Alma', 'Autó', 'Asztal'],
        'B': ['Béka', 'Banán', 'Bicikli'],
        'C': ['Cica', 'Citrom', 'Cukor'],
        'D': ['Daru', 'Dió', 'Doboz'],
        'E': ['Egér', 'Elefánt', 'Eper'],
        'F': ['Farkas', 'Fésű', 'Felhő'],
        'G': ['Gomba', 'Galamb', 'Golyó'],
        'H': ['Hajó', 'Ház', 'Híd'],
        'I': ['Iskola', 'Izzó', 'Íj'],
        'J': ['Játék', 'Jég', 'Juh'],
        'K': ['Kutya', 'Kígyó', 'Körte'],
        'L': ['Ló', 'Lámpa', 'Levél'],
        'M': ['Majom', 'Mókus', 'Mancs'],
        'N': ['Nyúl', 'Nap', 'Nadrág'],
        'O': ['Orr', 'Oroszlán', 'Olló'],
        'P': ['Pillangó', 'Pénz', 'Pók'],
        'Q': ['Quad', 'Quiche', 'Quantum'], // Using English words for Q as it's not common in Hungarian
        'R': ['Róka', 'Rizs', 'Rádió'],
        'S': ['Sün', 'Só', 'Sajt'],
        'T': ['Tigris', 'Tojás', 'Toll'],
        'U': ['Ujj', 'Unikornis', 'Utca'],
        'V': ['Víz', 'Virág', 'Vár'],
        'W': ['Web', 'Wifi', 'Whisky'], // Using English words for W as it's not common in Hungarian
        'X': ['Xilofon', 'Xenon', 'Xerox'], // Using English words for X as it's not common in Hungarian
        'Y': ['Yoyo', 'Yacht', 'Yoga'], // Using English words for Y as it's not common in Hungarian
        'Z': ['Zebra', 'Zokni', 'Zászló']
    },
    'es-ES': {
        'A': ['Avión', 'Árbol', 'Agua'],
        'B': ['Barco', 'Botella', 'Burro'],
        'C': ['Casa', 'Coche', 'Caballo'],
        'D': ['Delfín', 'Dedo', 'Dado'],
        'E': ['Elefante', 'Estrella', 'Escuela'],
        'F': ['Foca', 'Flor', 'Fuego'],
        'G': ['Gato', 'Girasol', 'Globo'],
        'H': ['Helado', 'Huevo', 'Hoja'],
        'I': ['Isla', 'Indio', 'Imán'],
        'J': ['Jirafa', 'Juego', 'Jabón'],
        'K': ['Koala', 'Kiwi', 'Karate'],
        'L': ['León', 'Luna', 'Libro'],
        'M': ['Mono', 'Mesa', 'Mariposa'],
        'N': ['Naranja', 'Nido', 'Nube'],
        'O': ['Oso', 'Ojo', 'Ocho'],
        'P': ['Perro', 'Pez', 'Pato'],
        'Q': ['Queso', 'Químico', 'Quince'],
        'R': ['Ratón', 'Rosa', 'Reloj'],
        'S': ['Sol', 'Silla', 'Serpiente'],
        'T': ['Tren', 'Tigre', 'Taza'],
        'U': ['Uvas', 'Uno', 'Unicornio'],
        'V': ['Vaca', 'Viento', 'Vaso'],
        'W': ['Web', 'Whisky', 'Wáter'],
        'X': ['Xilófono', 'Rayos X', 'Xenofobia'],
        'Y': ['Yate', 'Yoga', 'Yema'],
        'Z': ['Zorro', 'Zapato', 'Zanahoria']
    },
    'fr-FR': {
        'A': ['Avion', 'Arbre', 'Amour'],
        'B': ['Bateau', 'Bouteille', 'Bonbon'],
        'C': ['Maison', 'Voiture', 'Cheval'],
        'D': ['Dauphin', 'Doigt', 'Dé'],
        'E': ['Éléphant', 'Étoile', 'École'],
        'F': ['Phoque', 'Fleur', 'Feu'],
        'G': ['Chat', 'Tournesol', 'Ballon'],
        'H': ['Glace', 'Œuf', 'Feuille'],
        'I': ['Île', 'Indien', 'Aimant'],
        'J': ['Girafe', 'Jeu', 'Savon'],
        'K': ['Koala', 'Kiwi', 'Karaté'],
        'L': ['Lion', 'Lune', 'Livre'],
        'M': ['Singe', 'Table', 'Papillon'],
        'N': ['Orange', 'Nid', 'Nuage'],
        'O': ['Ours', 'Œil', 'Huit'],
        'P': ['Chien', 'Poisson', 'Canard'],
        'Q': ['Fromage', 'Chimique', 'Quinze'],
        'R': ['Souris', 'Rose', 'Horloge'],
        'S': ['Soleil', 'Chaise', 'Serpent'],
        'T': ['Train', 'Tigre', 'Tasse'],
        'U': ['Raisins', 'Un', 'Licorne'],
        'V': ['Vache', 'Vent', 'Verre'],
        'W': ['Web', 'Whisky', 'Wagon'],
        'X': ['Xylophone', 'Rayons X', 'Xénophobie'],
        'Y': ['Yacht', 'Yoga', 'Jaune'],
        'Z': ['Zèbre', 'Zéro', 'Zigzag']
    },
    'de-DE': {
        'A': ['Apfel', 'Ameise', 'Flugzeug'],
        'B': ['Ball', 'Banane', 'Boot'],
        'C': ['Katze', 'Auto', 'Computer'],
        'D': ['Hund', 'Ente', 'Delfin'],
        'E': ['Elefant', 'Ei', 'Erde'],
        'F': ['Fisch', 'Frosch', 'Blume'],
        'G': ['Giraffe', 'Ziege', 'Gitarre'],
        'H': ['Pferd', 'Haus', 'Hut'],
        'I': ['Eis', 'Iglu', 'Insel'],
        'J': ['Qualle', 'Jacke', 'Saft'],
        'K': ['Känguru', 'Drachen', 'Schlüssel'],
        'L': ['Löwe', 'Zitrone', 'Lampe'],
        'M': ['Affe', 'Mond', 'Berg'],
        'N': ['Nase', 'Nest', 'Notizbuch'],
        'O': ['Krake', 'Orange', 'Ozean'],
        'P': ['Pinguin', 'Klavier', 'Pizza'],
        'Q': ['Königin', 'Steppdecke', 'Frage'],
        'R': ['Kaninchen', 'Regenbogen', 'Roboter'],
        'S': ['Sonne', 'Schlange', 'Stern'],
        'T': ['Tiger', 'Zug', 'Baum'],
        'U': ['Regenschirm', 'Einhorn', 'Universum'],
        'V': ['Geige', 'Vulkan', 'Vase'],
        'W': ['Wal', 'Wassermelone', 'Fenster'],
        'X': ['Xylophon', 'Röntgen', 'Xenie'],
        'Y': ['Yak', 'Jojo', 'Garn'],
        'Z': ['Zebra', 'Zoo', 'Reißverschluss']
    },
    'it-IT': {
        'A': ['Ape', 'Albero', 'Amore'],
        'B': ['Barca', 'Bottiglia', 'Bambola'],
        'C': ['Casa', 'Cane', 'Cuore'],
        'D': ['Delfino', 'Dito', 'Dado'],
        'E': ['Elefante', 'Stella', 'Scuola'],
        'F': ['Foca', 'Fiore', 'Fuoco'],
        'G': ['Gatto', 'Girasole', 'Globo'],
        'H': ['Hotel', 'Hamburger', 'Hockey'], // Using English words for H as it's not common in Italian
        'I': ['Isola', 'Indiano', 'Inchiostro'],
        'J': ['Judo', 'Jeans', 'Jolly'], // Using English words for J as it's not common in Italian
        'K': ['Koala', 'Kiwi', 'Ketchup'], // Using English words for K as it's not common in Italian
        'L': ['Leone', 'Luna', 'Libro'],
        'M': ['Scimmia', 'Tavolo', 'Farfalla'],
        'N': ['Arancia', 'Nido', 'Nuvola'],
        'O': ['Orso', 'Occhio', 'Otto'],
        'P': ['Cane', 'Pesce', 'Anatra'],
        'Q': ['Formaggio', 'Quindici', 'Quaderno'],
        'R': ['Topo', 'Rosa', 'Orologio'],
        'S': ['Sole', 'Sedia', 'Serpente'],
        'T': ['Treno', 'Tigre', 'Tazza'],
        'U': ['Uva', 'Uno', 'Unicorno'],
        'V': ['Vacca', 'Vento', 'Vetro'],
        'W': ['Web', 'Whisky', 'Waffle'], // Using English words for W as it's not common in Italian
        'X': ['Xilofono', 'Raggi X', 'Xenofobia'], // Using English words for X as it's not common in Italian
        'Y': ['Yogurt', 'Yoga', 'Yacht'], // Using English words for Y as it's not common in Italian
        'Z': ['Zebra', 'Zucchero', 'Zucca']
    },
    'pt-PT': {
        'A': ['Avião', 'Árvore', 'Água'],
        'B': ['Barco', 'Garrafa', 'Burro'],
        'C': ['Casa', 'Carro', 'Cavalo'],
        'D': ['Golfinho', 'Dedo', 'Dado'],
        'E': ['Elefante', 'Estrela', 'Escola'],
        'F': ['Foca', 'Flor', 'Fogo'],
        'G': ['Gato', 'Girassol', 'Balão'],
        'H': ['Helicóptero', 'Hotel', 'Hamburguer'],
        'I': ['Ilha', 'Índio', 'Íman'],
        'J': ['Girafa', 'Jogo', 'Sabão'],
        'K': ['Koala', 'Kiwi', 'Karaté'],
        'L': ['Leão', 'Lua', 'Livro'],
        'M': ['Macaco', 'Mesa', 'Borboleta'],
        'N': ['Laranja', 'Ninho', 'Nuvem'],
        'O': ['Urso', 'Olho', 'Oito'],
        'P': ['Cão', 'Peixe', 'Pato'],
        'Q': ['Queijo', 'Quinze', 'Quadrado'],
        'R': ['Rato', 'Rosa', 'Relógio'],
        'S': ['Sol', 'Cadeira', 'Cobra'],
        'T': ['Comboio', 'Tigre', 'Chávena'],
        'U': ['Uvas', 'Um', 'Unicórnio'],
        'V': ['Vaca', 'Vento', 'Copo'],
        'W': ['Web', 'Whisky', 'Waffle'],
        'X': ['Xilofone', 'Raio-x', 'Xenofobia'],
        'Y': ['Ioga', 'Iate', 'Yeti'],
        'Z': ['Zebra', 'Zero', 'Ziguezague']
    },
    'ru-RU': {
        'А': ['Арбуз', 'Автобус', 'Аист'],
        'Б': ['Банан', 'Бабочка', 'Барабан'],
        'В': ['Волк', 'Вода', 'Велосипед'],
        'Г': ['Груша', 'Гриб', 'Голубь'],
        'Д': ['Дом', 'Дерево', 'Дельфин'],
        'Е': ['Ель', 'Енот', 'Ежевика'],
        'Ё': ['Ёжик', 'Ёлка', 'Ёрш'],
        'Ж': ['Жук', 'Жираф', 'Жаба'],
        'З': ['Заяц', 'Звезда', 'Зонт'],
        'И': ['Игла', 'Индейка', 'Ирис'],
        'Й': ['Йога', 'Йод', 'Йорк'],
        'К': ['Кот', 'Книга', 'Курица'],
        'Л': ['Лев', 'Лиса', 'Лодка'],
        'М': ['Мышь', 'Море', 'Медведь'],
        'Н': ['Нос', 'Ночь', 'Носки'],
        'О': ['Окно', 'Облако', 'Обезьяна'],
        'П': ['Птица', 'Паук', 'Поезд'],
        'Р': ['Радуга', 'Рыба', 'Рука'],
        'С': ['Солнце', 'Слон', 'Собака'],
        'Т': ['Тигр', 'Торт', 'Телефон'],
        'У': ['Утка', 'Улитка', 'Ухо'],
        'Ф': ['Флаг', 'Фонарь', 'Фрукт'],
        'Х': ['Хлеб', 'Холод', 'Хвост'],
        'Ц': ['Цветок', 'Цирк', 'Цапля'],
        'Ч': ['Часы', 'Чай', 'Черепаха'],
        'Ш': ['Шарф', 'Шляпа', 'Шоколад'],
        'Щ': ['Щука', 'Щенок', 'Щётка'],
        'Ъ': ['Объект', 'Подъезд', 'Съезд'],
        'Ы': ['Мышь', 'Рыба', 'Крыша'], // Words starting with 'Ы' are rare, often internal
        'Ь': ['День', 'Ночь', 'Дверь'],
        'Э': ['Эхо', 'Эскимо', 'Экран'],
        'Ю': ['Юла', 'Юрта', 'Ювелир'],
        'Я': ['Яблоко', 'Ящерица', 'Якорь']
    },
    'ja-JP': {
        'A': ['りんご', 'あり', '飛行機'],
        'B': ['ボール', 'バナナ', 'ボート'],
        'C': ['猫', '車', 'コンピューター'],
        'D': ['犬', 'アヒル', 'イルカ'],
        'E': ['象', '卵', '地球'],
        'F': ['魚', 'カエル', '花'],
        'G': ['キリン', 'ヤギ', 'ギター'],
        'H': ['馬', '家', '帽子'],
        'I': ['アイスクリーム', 'イグルー', '島'],
        'J': ['クラゲ', 'ジャケット', 'ジュース'],
        'K': ['カンガルー', '凧', '鍵'],
        'L': ['ライオン', 'レモン', 'ランプ'],
        'M': ['猿', '月', '山'],
        'N': ['鼻', '巣', 'ノート'],
        'O': ['タコ', 'オレンジ', '海'],
        'P': ['ペンギン', 'ピアノ', 'ピザ'],
        'Q': ['女王', 'キルト', '質問'],
        'R': ['ウサギ', '虹', 'ロボット'],
        'S': ['太陽', 'ヘビ', '星'],
        'T': ['虎', '電車', '木'],
        'U': ['傘', 'ユニコーン', '宇宙'],
        'V': ['バイオリン', '火山', '花瓶'],
        'W': ['クジラ', 'スイカ', '窓'],
        'X': ['木琴', 'レントゲン'],
        'Y': ['ヤク', 'ヨーヨー', '毛糸'],
        'Z': ['シマウマ', '動物園', 'ジッパー']
    },
    'ko-KR': {
        'A': ['사과', '개미', '비행기'],
        'B': ['공', '바나나', '보트'],
        'C': ['고양이', '자동차', '컴퓨터'],
        'D': ['개', '오리', '돌고래'],
        'E': ['코끼리', '달걀', '지구'],
        'F': ['물고기', '개구리', '꽃'],
        'G': ['기린', '염소', '기타'],
        'H': ['말', '집', '모자'],
        'I': ['아이스크림', '이글루', '섬'],
        'J': ['해파리', '재킷', '주스'],
        'K': ['캥거루', '연', '열쇠'],
        'L': ['사자', '레몬', '램프'],
        'M': ['원숭이', '달', '산'],
        'N': ['코', '둥지', '공책'],
        'O': ['문어', '오렌지', '바다'],
        'P': ['펭귄', '피아노', '피자'],
        'Q': ['여왕', '퀼트', '질문'],
        'R': ['토끼', '무지개', '로봇'],
        'S': ['태양', '뱀', '별'],
        'T': ['호랑이', '기차', '나무'],
        'U': ['우산', '유니콘', '우주'],
        'V': ['바이올린', '화산', '꽃병'],
        'W': ['고래', '수박', '창문'],
        'X': ['실로폰', '엑스레이'],
        'Y': ['야크', '요요', '털실'],
        'Z': ['얼룩말', '동물원', '지퍼']
    },
    'zh-CN': {
        'A': ['苹果', '蚂蚁', '飞机'],
        'B': ['球', '香蕉', '船'],
        'C': ['猫', '汽车', '电脑'],
        'D': ['狗', '鸭子', '海豚'],
        'E': ['大象', '鸡蛋', '地球'],
        'F': ['鱼', '青蛙', '花'],
        'G': ['长颈鹿', '山羊', '吉他'],
        'H': ['马', '房子', '帽子'],
        'I': ['冰淇淋', '冰屋', '岛屿'],
        'J': ['水母', '夹克', '果汁'],
        'K': ['袋鼠', '风筝', '钥匙'],
        'L': ['狮子', '柠檬', '灯'],
        'M': ['猴子', '月亮', '山'],
        'N': ['鼻子', '鸟巢', '笔记本'],
        'O': ['章鱼', '橙子', '海洋'],
        'P': ['企鹅', '钢琴', '披萨'],
        'Q': ['女王', '被子', '问题'],
        'R': ['兔子', '彩虹', '机器人'],
        'S': ['太阳', '蛇', '星星'],
        'T': ['老虎', '火车', '树'],
        'U': ['雨伞', '独角兽', '宇宙'],
        'V': ['小提琴', '火山', '花瓶'],
        'W': ['鲸鱼', '西瓜', '窗户'],
        'X': ['木琴', 'X光'],
        'Y': ['牦牛', '溜溜球', '毛线'],
        'Z': ['斑马', '动物园', '拉链']
    }
};

textBox.addEventListener('click', () => {
    hiddenInput.focus();
});

document.addEventListener('keydown', (event) => {
    const key = event.key;
    const lang = langSelect.value;
    const isSpecialKey = key.length > 1 && key !== 'Backspace' && key !== 'Enter';

    if (isSpecialKey) {
        return;
    }

    let displayKey = key.toUpperCase();
    let spokenKey = key;
    let exampleWord = null;

    if (key === 'Backspace') {
        textBox.textContent = textBox.textContent.slice(0, -1);
        displayKey = '⌫'; // Backspace symbol
        spokenKey = translations[lang]['Backspace'];
        event.preventDefault(); // Prevent browser back navigation
    } else if (key === 'Enter') {
        textBox.textContent += '\n';
        displayKey = '⏎'; // Enter symbol
        spokenKey = translations[lang]['Enter'];
        event.preventDefault(); // Prevent default enter behavior
    } else {
        textBox.textContent += displayKey;
        if (sayExamplesCheckbox.checked && exampleWords[lang] && exampleWords[lang][displayKey]) {
            const words = exampleWords[lang][displayKey];
            exampleWord = words[Math.floor(Math.random() * words.length)];
        }
    }

    // Show the overlay with the pressed key
    overlay.textContent = displayKey;
    overlay.classList.add('show');

    // Hide the overlay after a short delay
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1000);

    // Play the sound for the key
    speak(spokenKey, exampleWord);
});

resetButton.addEventListener('click', () => {
    textBox.textContent = '';
});

printButton.addEventListener('click', () => {
    window.print();
});

function speak(letter, exampleWord = null) {
    speechSynthesis.cancel(); // Prevent audio queuing

    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = langSelect.value;

    if (exampleWord) {
        const exampleUtterance = new SpeechSynthesisUtterance(exampleWord);
        exampleUtterance.lang = langSelect.value;
        utterance.onend = () => {
            speechSynthesis.speak(exampleUtterance);
        };
    }

    speechSynthesis.speak(utterance);
}
