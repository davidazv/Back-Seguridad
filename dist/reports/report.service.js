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
exports.ReportService = void 0;
const common_1 = require("@nestjs/common");
const db_service_1 = require("../db/db.service");
const crypto_1 = require("crypto");
let ReportService = class ReportService {
    dbService;
    constructor(dbService) {
        this.dbService = dbService;
    }
    async findAllWithFilters(filters) {
        const pool = this.dbService.getPool();
        let sql = `
      SELECT 
        r.*,
        u.name as user_name,
        rc.name as category_name,
        rs.name as status_name,
        a.name as assigned_admin_name
      FROM reports r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN report_categories rc ON r.category_id = rc.id
      LEFT JOIN report_statuses rs ON r.status_id = rs.id
      LEFT JOIN admins a ON r.assigned_admin_id = a.id
      WHERE 1=1
    `;
        const params = [];
        if (filters?.dateFrom) {
            sql += ' AND r.incident_date >= ?';
            params.push(filters.dateFrom);
        }
        if (filters?.dateTo) {
            sql += ' AND r.incident_date <= ?';
            params.push(filters.dateTo);
        }
        if (filters?.categoryId) {
            sql += ' AND r.category_id = ?';
            params.push(filters.categoryId);
        }
        if (filters?.statusId) {
            sql += ' AND r.status_id = ?';
            params.push(filters.statusId);
        }
        sql += ' ORDER BY r.created_at DESC';
        const [rows] = await pool.query(sql, params);
        return rows.map(row => this.mapToDto(row));
    }
    async findByUserId(userId, filters) {
        const pool = this.dbService.getPool();
        let sql = 'SELECT * FROM reports WHERE user_id = ?';
        const params = [userId];
        if (filters?.dateFrom) {
            sql += ' AND incident_date >= ?';
            params.push(filters.dateFrom);
        }
        if (filters?.dateTo) {
            sql += ' AND incident_date <= ?';
            params.push(filters.dateTo);
        }
        if (filters?.categoryId) {
            sql += ' AND category_id = ?';
            params.push(filters.categoryId);
        }
        if (filters?.statusId) {
            sql += ' AND status_id = ?';
            params.push(filters.statusId);
        }
        sql += ' ORDER BY created_at DESC';
        const [rows] = await pool.query(sql, params);
        return rows.map(row => this.mapToDto(row));
    }
    async findAll() {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        r.*,
        u.name as user_name,
        rc.name as category_name,
        rs.name as status_name,
        a.name as assigned_admin_name
      FROM reports r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN report_categories rc ON r.category_id = rc.id
      LEFT JOIN report_statuses rs ON r.status_id = rs.id
      LEFT JOIN admins a ON r.assigned_admin_id = a.id
      ORDER BY r.created_at DESC
    `;
        const [rows] = await pool.query(sql);
        return rows.map(row => this.mapToDto(row));
    }
    async findById(id) {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        r.*,
        u.name as user_name,
        rc.name as category_name,
        rs.name as status_name,
        a.name as assigned_admin_name
      FROM reports r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN report_categories rc ON r.category_id = rc.id
      LEFT JOIN report_statuses rs ON r.status_id = rs.id
      LEFT JOIN admins a ON r.assigned_admin_id = a.id
      WHERE r.id = ?
    `;
        const [rows] = await pool.query(sql, [id]);
        const reports = rows;
        if (reports.length === 0) {
            throw new common_1.NotFoundException(`Reporte con ID ${id} no encontrado`);
        }
        return this.mapToDto(reports[0]);
    }
    async create(userId, createReportDto) {
        const pool = this.dbService.getPool();
        const sql = `
      INSERT INTO reports 
      (user_id, category_id, status_id, title, description, incident_date, location, fraud_contact, evidence_url, is_anonymous) 
      VALUES (?, ?, 1, ?, ?, ?, ?, ?, ?, ?)
    `;
        let incidentDate = null;
        if (createReportDto.incident_date) {
            const dateObj = new Date(createReportDto.incident_date);
            incidentDate = dateObj.toISOString().split('T')[0];
        }
        const [result] = await pool.query(sql, [
            userId,
            createReportDto.category_id,
            createReportDto.title,
            createReportDto.description,
            incidentDate,
            createReportDto.location || null,
            createReportDto.fraud_contact || null,
            createReportDto.evidence_url || null,
            createReportDto.is_anonymous || false
        ]);
        const insertResult = result;
        return this.findById(insertResult.insertId);
    }
    async createGuestReport(createReportDto) {
        const pool = this.dbService.getPool();
        const sql = `
      INSERT INTO reports 
      (user_id, category_id, status_id, title, description, incident_date, location, fraud_contact, evidence_url, is_anonymous) 
      VALUES (NULL, ?, 1, ?, ?, ?, ?, ?, ?, 1)
    `;
        let incidentDate = null;
        if (createReportDto.incident_date) {
            const dateObj = new Date(createReportDto.incident_date);
            incidentDate = dateObj.toISOString().split('T')[0];
        }
        const [result] = await pool.query(sql, [
            createReportDto.category_id,
            createReportDto.title,
            createReportDto.description,
            incidentDate,
            createReportDto.location || null,
            createReportDto.fraud_contact || null,
            createReportDto.evidence_url || null
        ]);
        const insertResult = result;
        return this.findById(insertResult.insertId);
    }
    async updateAsAdmin(id, updateReportDto) {
        const pool = this.dbService.getPool();
        const report = await this.findById(id);
        const setParts = [];
        const values = [];
        if (updateReportDto.category_id !== undefined) {
            setParts.push('category_id = ?');
            values.push(updateReportDto.category_id);
        }
        if (updateReportDto.status_id !== undefined) {
            setParts.push('status_id = ?');
            values.push(updateReportDto.status_id);
            if (updateReportDto.status_id === 2 && !report.assigned_admin_id && !updateReportDto.assigned_admin_id) {
                const availableAdmins = [1, 2, 3];
                const randomIndex = (0, crypto_1.randomBytes)(1)[0] % availableAdmins.length;
                const randomAdminId = availableAdmins[randomIndex];
                setParts.push('assigned_admin_id = ?');
                values.push(randomAdminId);
            }
        }
        if (updateReportDto.assigned_admin_id !== undefined) {
            setParts.push('assigned_admin_id = ?');
            values.push(updateReportDto.assigned_admin_id);
        }
        if (updateReportDto.title !== undefined) {
            setParts.push('title = ?');
            values.push(updateReportDto.title);
        }
        if (updateReportDto.description !== undefined) {
            setParts.push('description = ?');
            values.push(updateReportDto.description);
        }
        if (updateReportDto.incident_date !== undefined) {
            setParts.push('incident_date = ?');
            const date = updateReportDto.incident_date
                ? new Date(updateReportDto.incident_date).toISOString().split('T')[0]
                : null;
            values.push(date);
        }
        if (updateReportDto.location !== undefined) {
            setParts.push('location = ?');
            values.push(updateReportDto.location);
        }
        if (updateReportDto.evidence_url !== undefined) {
            setParts.push('evidence_url = ?');
            values.push(updateReportDto.evidence_url);
        }
        if (setParts.length === 0) {
            return report;
        }
        const sql = `UPDATE reports SET ${setParts.join(', ')} WHERE id = ?`;
        values.push(id);
        await pool.query(sql, values);
        return this.findById(id);
    }
    async update(id, userId, updateReportDto) {
        const pool = this.dbService.getPool();
        const report = await this.findById(id);
        if (report.user_id !== userId) {
            throw new common_1.ForbiddenException('No tienes permiso para actualizar este reporte');
        }
        if (report.status_id !== 1) {
            throw new common_1.ForbiddenException('Solo se pueden editar reportes en estado pendiente');
        }
        const setParts = [];
        const values = [];
        if (updateReportDto.category_id !== undefined) {
            setParts.push('category_id = ?');
            values.push(updateReportDto.category_id);
        }
        if (updateReportDto.title !== undefined) {
            setParts.push('title = ?');
            values.push(updateReportDto.title);
        }
        if (updateReportDto.description !== undefined) {
            setParts.push('description = ?');
            values.push(updateReportDto.description);
        }
        if (updateReportDto.incident_date !== undefined) {
            setParts.push('incident_date = ?');
            values.push(updateReportDto.incident_date);
        }
        if (updateReportDto.location !== undefined) {
            setParts.push('location = ?');
            values.push(updateReportDto.location);
        }
        if (updateReportDto.evidence_url !== undefined) {
            setParts.push('evidence_url = ?');
            values.push(updateReportDto.evidence_url);
        }
        if (setParts.length === 0) {
            return report;
        }
        values.push(id);
        const sql = `UPDATE reports SET ${setParts.join(', ')} WHERE id = ?`;
        await pool.query(sql, values);
        return this.findById(id);
    }
    async delete(id, userId) {
        const pool = this.dbService.getPool();
        const report = await this.findById(id);
        if (report.user_id !== userId) {
            throw new common_1.ForbiddenException('No tienes permiso para eliminar este reporte');
        }
        if (report.status_id !== 1) {
            throw new common_1.ForbiddenException('Solo se pueden eliminar reportes en estado pendiente');
        }
        await pool.query('DELETE FROM reports WHERE id = ?', [id]);
    }
    async processUploadedFiles(files) {
        const fileUrls = [];
        for (const file of files) {
            const fileUrl = `http://localhost:3000/public/uploads/${file.filename}`;
            fileUrls.push(fileUrl);
        }
        return fileUrls;
    }
    async createWithFiles(userId, createReportDto, files) {
        const pool = this.dbService.getPool();
        let evidenceUrl = null;
        if (files && files.length > 0) {
            const fileUrls = await this.processUploadedFiles(files);
            evidenceUrl = fileUrls[0];
        }
        const sql = `
      INSERT INTO reports 
      (user_id, category_id, status_id, title, description, incident_date, location, fraud_contact, evidence_url, is_anonymous) 
      VALUES (?, ?, 1, ?, ?, ?, ?, ?, ?, ?)
    `;
        let incidentDate = null;
        if (createReportDto.incident_date) {
            const dateObj = new Date(createReportDto.incident_date);
            incidentDate = dateObj.toISOString().split('T')[0];
        }
        const [result] = await pool.query(sql, [
            userId,
            createReportDto.category_id,
            createReportDto.title,
            createReportDto.description,
            incidentDate,
            createReportDto.location || null,
            createReportDto.fraud_contact || null,
            evidenceUrl,
            createReportDto.is_anonymous || false
        ]);
        const insertResult = result;
        return this.findById(insertResult.insertId);
    }
    async createGuestReportWithFiles(createReportDto, files) {
        const pool = this.dbService.getPool();
        let evidenceUrl = null;
        if (files && files.length > 0) {
            const fileUrls = await this.processUploadedFiles(files);
            evidenceUrl = fileUrls[0];
        }
        const sql = `
      INSERT INTO reports 
      (user_id, category_id, status_id, title, description, incident_date, location, fraud_contact, evidence_url, is_anonymous) 
      VALUES (NULL, ?, 1, ?, ?, ?, ?, ?, ?, 1)
    `;
        let incidentDate = null;
        if (createReportDto.incident_date) {
            const dateObj = new Date(createReportDto.incident_date);
            incidentDate = dateObj.toISOString().split('T')[0];
        }
        const [result] = await pool.query(sql, [
            createReportDto.category_id,
            createReportDto.title,
            createReportDto.description,
            incidentDate,
            createReportDto.location || null,
            createReportDto.fraud_contact || null,
            evidenceUrl
        ]);
        const insertResult = result;
        return this.findById(insertResult.insertId);
    }
    async getComments(reportId) {
        const pool = this.dbService.getPool();
        await this.findById(reportId);
        const sql = `
      SELECT 
        rc.id,
        rc.report_id,
        rc.admin_id,
        a.name as admin_name,
        rc.comment,
        rc.is_internal,
        rc.created_at,
        rc.updated_at
      FROM report_comments rc
      LEFT JOIN admins a ON rc.admin_id = a.id
      WHERE rc.report_id = ?
      ORDER BY rc.created_at ASC
    `;
        const [rows] = await pool.query(sql, [reportId]);
        return rows.map(row => this.mapCommentToDto(row));
    }
    async addComment(reportId, adminId, createCommentDto) {
        const pool = this.dbService.getPool();
        await this.findById(reportId);
        const sql = `
      INSERT INTO report_comments (report_id, admin_id, comment, is_internal)
      VALUES (?, ?, ?, ?)
    `;
        const [result] = await pool.query(sql, [
            reportId,
            adminId,
            createCommentDto.comment,
            createCommentDto.is_internal || false
        ]);
        const insertResult = result;
        return this.getCommentById(insertResult.insertId);
    }
    async updateComment(commentId, adminId, updateCommentDto) {
        const pool = this.dbService.getPool();
        const comment = await this.getCommentById(commentId);
        if (comment.admin_id !== adminId) {
            throw new common_1.ForbiddenException('Solo puedes editar tus propios comentarios');
        }
        const sql = `
      UPDATE report_comments 
      SET comment = ?, is_internal = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
        await pool.query(sql, [
            updateCommentDto.comment,
            updateCommentDto.is_internal || false,
            commentId
        ]);
        return this.getCommentById(commentId);
    }
    async deleteComment(commentId, adminId) {
        const pool = this.dbService.getPool();
        const comment = await this.getCommentById(commentId);
        if (comment.admin_id !== adminId) {
            throw new common_1.ForbiddenException('Solo puedes eliminar tus propios comentarios');
        }
        const sql = `DELETE FROM report_comments WHERE id = ?`;
        const [result] = await pool.query(sql, [commentId]);
        const deleteResult = result;
        if (deleteResult.affectedRows === 0) {
            throw new common_1.NotFoundException('Comentario no encontrado');
        }
    }
    async getCommentById(commentId) {
        const pool = this.dbService.getPool();
        const sql = `
      SELECT 
        rc.id,
        rc.report_id,
        rc.admin_id,
        a.name as admin_name,
        rc.comment,
        rc.is_internal,
        rc.created_at,
        rc.updated_at
      FROM report_comments rc
      LEFT JOIN admins a ON rc.admin_id = a.id
      WHERE rc.id = ?
    `;
        const [rows] = await pool.query(sql, [commentId]);
        const results = rows;
        if (results.length === 0) {
            throw new common_1.NotFoundException('Comentario no encontrado');
        }
        return this.mapCommentToDto(results[0]);
    }
    mapCommentToDto(row) {
        return {
            id: row.id,
            report_id: row.report_id,
            admin_id: row.admin_id,
            admin_name: row.admin_name,
            comment: row.comment,
            is_internal: row.is_internal,
            created_at: row.created_at,
            updated_at: row.updated_at,
        };
    }
    mapToDto(row) {
        return {
            id: row.id,
            user_id: row.user_id,
            user_name: row.is_anonymous ? 'Anónimo' : row.user_name,
            category_id: row.category_id,
            category_name: row.category_name,
            status_id: row.status_id,
            status_name: row.status_name,
            title: row.title,
            description: row.description,
            incident_date: row.incident_date,
            location: row.location,
            fraud_contact: row.fraud_contact,
            evidence_url: row.evidence_url,
            assigned_admin_id: row.assigned_admin_id,
            assigned_admin_name: row.assigned_admin_name,
            is_anonymous: row.is_anonymous,
            created_at: row.created_at,
            updated_at: row.updated_at,
        };
    }
};
exports.ReportService = ReportService;
exports.ReportService = ReportService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [db_service_1.DbService])
], ReportService);
//# sourceMappingURL=report.service.js.map