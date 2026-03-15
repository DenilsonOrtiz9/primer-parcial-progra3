const Node = require('../model/Node');

class ListaEnlazada {

    constructor() {
        this.head = null;
    }

    add(id, value) {
        const newNode = new Node(id, value);

        if (!this.head) {
            this.head = newNode;
            return newNode;
        }

        let current = this.head;

        while (current.next) {
            current = current.next;
        }

        current.next = newNode;
        return newNode;
    }

    getAll() {
        let current = this.head;
        const values = [];

        while (current) {
            values.push({ id: current.id, value: current.value });
            current = current.next;
        }

        return values;
    }

    getById(id) {
        let current = this.head;

        while (current) {
            if (current.id === id) {
                return { id: current.id, value: current.value };
            }
            current = current.next;
        }

        return null;
    }

    removeById(id) {
        if (!this.head) {
            return false;
        }

        if (this.head.id === id) {
            this.head = this.head.next;
            return true;
        }

        let current = this.head;

        while (current.next) {
            if (current.next.id === id) {
                current.next = current.next.next;
                return true;
            }
            current = current.next;
        }

        return false;
    }
}

module.exports = ListaEnlazada;
