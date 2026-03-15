const repository = require('../repository/RepositorioListaEnlazada');

class ListaEnlazadaService {

    add(value) {
        return repository.add(value);
    }

    getAll() {
        return repository.getAll();
    }

    getById(id) {
        return repository.getById(id);
    }

    removeById(id) {
        return repository.removeById(id);
    }
}

module.exports = new ListaEnlazadaService();
