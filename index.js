class Publicacao {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }

    ficha() {
        return this.titulo + ' — ' + this.autor;
    }
}

class Livro extends Publicacao {
    constructor(titulo, autor, paginas) {
        super(titulo, autor);
        this.paginas = paginas;
    }

    ficha() {
        return super.ficha() + ' (' + this.paginas + ' páginas)';
    }
}

class Audiolivro extends Publicacao {
    constructor(titulo, autor, minutos) {
        super(titulo, autor);
        this.minutos = minutos;
    }

    ficha() {
        return super.ficha() + ' (' + this.minutos + ' min)';
    }
}

const acervo = [
    new Livro('A ponte', 'Ana Lima', 132),
    new Livro('Rios de areia', 'Isa Reis', 208),
    new Audiolivro('A ponte', 'Ana Lima', 195)
];

acervo.forEach(item => console.log(item.ficha()));
