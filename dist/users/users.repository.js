"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersRepository = void 0;
const common_1 = require("@nestjs/common");
const db_service_1 = require("../db/db.service");
let UsersRepository = class UsersRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async createUser(email, name, password_hash, salt) {
        const sql = `INSERT INTO users (email, name, password_hash, salt) VALUES (?, ?, ?, ?)`;
        const [result] = await this.db.getPool().query(sql, [email, name, password_hash, salt]);
        const insertResult = result;
        const userId = insertResult.insertId;
        return this.findById(userId);
    }
    async findByEmail(email) {
        const sql = `SELECT * FROM users WHERE email = ? LIMIT 1`;
        const [rows] = await this.db.getPool().query(sql, [email]);
        const result = rows;
        return result[0] || null;
    }
    async findById(id) {
        const sql = `SELECT * FROM users WHERE id = ? LIMIT 1`;
        const [rows] = await this.db.getPool().query(sql, [id]);
        const result = rows;
        return result[0] || null;
    }
    async findAll() {
        const sql = `SELECT * FROM users ORDER BY id`;
        const [rows] = await this.db.getPool().query(sql);
        return rows;
    }
    async updateUser(id, updates) {
        const setParts = [];
        const values = [];
        if (updates.email) {
            setParts.push(`email = ?`);
            values.push(updates.email);
        }
        if (updates.name) {
            setParts.push(`name = ?`);
            values.push(updates.name);
        }
        if (updates.password_hash) {
            setParts.push(`password_hash = ?`);
            values.push(updates.password_hash);
        }
        if (setParts.length === 0) {
            return this.findById(id);
        }
        values.push(id);
        const sql = `UPDATE users SET ${setParts.join(", ")} WHERE id = ?`;
        await this.db.getPool().query(sql, values);
        return this.findById(id);
    }
};
exports.UsersRepository = UsersRepository;
exports.UsersRepository = UsersRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [db_service_1.DbService])
], UsersRepository);
//# sourceMappingURL=users.repository.js.map