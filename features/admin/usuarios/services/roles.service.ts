import {BaseService} from '@/services/api/base.service';
import type {Rol} from '@/types';

class RolesService extends BaseService {
    constructor() {
        super('/rol');
    }

    async getAllRoles(): Promise<Rol[]> {
        return this.get<Rol[]>('');
    }
}

export const rolesService = new RolesService();
