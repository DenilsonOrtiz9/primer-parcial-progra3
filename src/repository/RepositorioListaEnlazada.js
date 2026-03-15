const ListaEnlazada = require('../structure/ListaEnlazada');

class ListaEnlazadaRepository {

    constructor() {
        this.list = new ListaEnlazada();
        this.currentId = 1;
    }

    add(value) {
        const id = this.currentId++;
        return this.list.add(id, value);
    }

    getAll() {
        return this.list.getAll();
    }

    getById(id) {
        return this.list.getById(id);
    }

    removeById(id) {
        return this.list.removeById(id);
    }
}

module.exports = new ListaEnlazadaRepository();
