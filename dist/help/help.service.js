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
exports.HelpService = void 0;
const common_1 = require("@nestjs/common");
const db_service_1 = require("../db/db.service");
let HelpService = class HelpService {
    dbService;
    constructor(dbService) {
        this.dbService = dbService;
    }
    async create(userId, createHelpRequestDto) {
        const pool = this.dbService.getPool();
        const sql = `
      INSERT INTO help_requests (user_id, title, description, priority, status) 
      VALUES (?, ?, ?, ?, 'pending')
    `;
        const [result] = await pool.query(sql, [
            userId,
            createHelpRequestDto.title,
            createHelpRequestDto.description,
            createHelpRequestDto.priority
        ]);
        const insertResult = result;
        return this.findById(insertResult.insertId);
    }
    async findByUserId(userId) {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        hr.*,
        u.name as user_name,
        a.name as assigned_admin_name
      FROM help_requests hr
      LEFT JOIN users u ON hr.user_id = u.id
      LEFT JOIN admins a ON hr.assigned_admin_id = a.id
      WHERE hr.user_id = ?
      ORDER BY 
        CASE hr.priority 
          WHEN 'urgent' THEN 1 
          WHEN 'normal' THEN 2 
          WHEN 'low' THEN 3 
        END,
        hr.created_at DESC
    `;
        const [rows] = await pool.query(sql, [userId]);
        return rows.map(row => this.mapToDto(row));
    }
    async findAll() {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        hr.*,
        u.name as user_name,
        a.name as assigned_admin_name
      FROM help_requests hr
      LEFT JOIN users u ON hr.user_id = u.id
      LEFT JOIN admins a ON hr.assigned_admin_id = a.id
      ORDER BY 
        CASE hr.priority 
          WHEN 'urgent' THEN 1 
          WHEN 'normal' THEN 2 
          WHEN 'low' THEN 3 
        END,
        hr.created_at DESC
    `;
        const [rows] = await pool.query(sql);
        return rows.map(row => this.mapToDto(row));
    }
    async findPending() {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        hr.*,
        u.name as user_name,
        a.name as assigned_admin_name
      FROM help_requests hr
      LEFT JOIN users u ON hr.user_id = u.id
      LEFT JOIN admins a ON hr.assigned_admin_id = a.id
      WHERE hr.status = 'pending'
      ORDER BY 
        CASE hr.priority 
          WHEN 'urgent' THEN 1 
          WHEN 'normal' THEN 2 
          WHEN 'low' THEN 3 
        END,
        hr.created_at DESC
    `;
        const [rows] = await pool.query(sql);
        return rows.map(row => this.mapToDto(row));
    }
    async findById(id) {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        hr.*,
        u.name as user_name,
        a.name as assigned_admin_name
      FROM help_requests hr
      LEFT JOIN users u ON hr.user_id = u.id
      LEFT JOIN admins a ON hr.assigned_admin_id = a.id
      WHERE hr.id = ?
    `;
        const [rows] = await pool.query(sql, [id]);
        const helpRequests = rows;
        if (helpRequests.length === 0) {
            throw new common_1.NotFoundException(`Solicitud de ayuda con ID ${id} no encontrada`);
        }
        return this.mapToDto(helpRequests[0]);
    }
    async respond(id, adminId, respondDto) {
        const pool = this.dbService.getPool();
        const helpRequest = await this.findById(id);
        const newStatus = respondDto.status || 'resolved';
        const sql = `
      UPDATE help_requests 
      SET admin_response = ?, status = ?, assigned_admin_id = ?, responded_at = NOW()
      WHERE id = ?
    `;
        await pool.query(sql, [
            respondDto.admin_response,
            newStatus,
            adminId,
            id
        ]);
        await this.createNotification(helpRequest.user_id, id, respondDto.admin_response);
        return this.findById(id);
    }
    async assign(id, adminId) {
        const pool = this.dbService.getPool();
        await this.findById(id);
        const sql = `
      UPDATE help_requests 
      SET assigned_admin_id = ?, status = 'in_progress'
      WHERE id = ?
    `;
        await pool.query(sql, [adminId, id]);
        return this.findById(id);
    }
    async createNotification(userId, helpRequestId, adminResponse) {
        const pool = this.dbService.getPool();
        const sql = `
      INSERT INTO notifications (user_id, help_request_id, title, message, type)
      VALUES (?, ?, ?, ?, 'info')
    `;
        await pool.query(sql, [
            userId,
            helpRequestId,
            'Respuesta a tu solicitud de ayuda',
            `El administrador ha respondido a tu solicitud: ${adminResponse.substring(0, 100)}${adminResponse.length > 100 ? '...' : ''}`
        ]);
    }
    mapToDto(row) {
        return {
            id: row.id,
            user_id: row.user_id,
            user_name: row.user_name,
            title: row.title,
            description: row.description,
            priority: row.priority,
            status: row.status,
            admin_response: row.admin_response,
            assigned_admin_id: row.assigned_admin_id,
            assigned_admin_name: row.assigned_admin_name,
            responded_at: row.responded_at,
            created_at: row.created_at,
            updated_at: row.updated_at,
        };
    }
};
exports.HelpService = HelpService;
exports.HelpService = HelpService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [db_service_1.DbService])
], HelpService);
//# sourceMappingURL=help.service.js.map