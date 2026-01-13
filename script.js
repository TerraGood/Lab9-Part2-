class Component {
    constructor(selector) {
        this.$el = document.querySelector(selector);
    }

    blockHide() {
        this.$el.style.display = 'none';
        console.log('Блок приховано');
    }

    editColor(color) {
        this.$el.style.background = color;
        console.log(`Колір змінено на: ${color}`);
    }
    
    editText(text) {
        this.$el.textContent = text;
        console.log(`Текст змінено на: ${text}`);
    }
}

class Box extends Component {
    constructor(options) {
        super(options.selector);

        this.$el.style.width = options.width + 'px';
        this.$el.style.height = options.height + 'px';
        this.$el.style.background = options.color;
    }
}

const box1 = new Box({
    selector: '#box1',
    width: 1000,
    height: 50,
    color: 'blue'  
});

setTimeout(() => {
    box1.editColor('red'); 
}, 4000); 

// Застосовуємо додатковий метод
box1.editText('Лабораторна робота виконана!');