"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDog = exports.updateDog = exports.createDog = exports.getDogById = exports.getAllDogs = void 0;
const Dog_1 = __importDefault(require("../models/Dog"));
// Obter todos os cachorros
const getAllDogs = async (req, res) => {
    try {
        const dogs = await Dog_1.default.find();
        res.status(200).json(dogs);
    }
    catch (error) {
        res.status(500).json({ message: 'Erro ao buscar cachorros', error });
    }
};
exports.getAllDogs = getAllDogs;
// Obter um cachorro pelo ID
const getDogById = async (req, res) => {
    try {
        const dog = await Dog_1.default.findById(req.params.id);
        if (!dog) {
            res.status(404).json({ message: 'Cachorro não encontrado' });
            return;
        }
        res.status(200).json(dog);
    }
    catch (error) {
        res.status(500).json({ message: 'Erro ao buscar cachorro', error });
    }
};
exports.getDogById = getDogById;
// Criar um novo cachorro
const createDog = async (req, res) => {
    var _a;
    try {
        const { nome, raca, peso, idade, proprietario, name, breed, weight, age, owner } = req.body;
        const foto = ((_a = req.file) === null || _a === void 0 ? void 0 : _a.filename) || null;
        const finalName = name !== null && name !== void 0 ? name : nome;
        const finalBreed = breed !== null && breed !== void 0 ? breed : raca;
        const finalWeight = typeof weight !== 'undefined' ? weight : peso;
        const finalAge = typeof age !== 'undefined' ? age : idade;
        const finalOwner = owner !== null && owner !== void 0 ? owner : proprietario;
        if (!finalName || !finalBreed || finalWeight === undefined || finalAge === undefined || !finalOwner || !foto) {
            res.status(400).json({ message: 'Todos os campos são obrigatórios (nome, raca, peso, idade, proprietario, foto)' });
            return;
        }
        const newDog = new Dog_1.default({
            name: finalName,
            breed: finalBreed,
            weight: Number(finalWeight),
            age: Number(finalAge),
            owner: finalOwner,
            foto,
        });
        const savedDog = await newDog.save();
        res.status(201).json(savedDog);
    }
    catch (error) {
        console.error('Erro ao criar cão:', error);
        res.status(400).json({ message: 'Erro ao criar cachorro', error });
    }
};
exports.createDog = createDog;
// Atualizar um cachorro
const updateDog = async (req, res) => {
    var _a;
    try {
        const { nome, raca, peso, idade, proprietario, name, breed, weight, age, owner } = req.body;
        const foto = (_a = req.file) === null || _a === void 0 ? void 0 : _a.filename;
        const updateData = {};
        if (nome || name)
            updateData.name = name !== null && name !== void 0 ? name : nome;
        if (raca || breed)
            updateData.breed = breed !== null && breed !== void 0 ? breed : raca;
        if (typeof peso !== 'undefined' || typeof weight !== 'undefined')
            updateData.weight = Number(weight !== null && weight !== void 0 ? weight : peso);
        if (typeof idade !== 'undefined' || typeof age !== 'undefined')
            updateData.age = Number(age !== null && age !== void 0 ? age : idade);
        if (proprietario || owner)
            updateData.owner = owner !== null && owner !== void 0 ? owner : proprietario;
        if (foto)
            updateData.foto = foto;
        const updatedDog = await Dog_1.default.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updatedDog) {
            res.status(404).json({ message: 'Cachorro não encontrado' });
            return;
        }
        res.status(200).json(updatedDog);
    }
    catch (error) {
        res.status(400).json({ message: 'Erro ao atualizar cachorro', error });
    }
};
exports.updateDog = updateDog;
// Excluir um cachorro
const deleteDog = async (req, res) => {
    try {
        const deletedDog = await Dog_1.default.findByIdAndDelete(req.params.id);
        if (!deletedDog) {
            res.status(404).json({ message: 'Cachorro não encontrado' });
            return;
        }
        res.status(200).json({ message: 'Cachorro excluído com sucesso' });
    }
    catch (error) {
        res.status(500).json({ message: 'Erro ao excluir cachorro', error });
    }
};
exports.deleteDog = deleteDog;
