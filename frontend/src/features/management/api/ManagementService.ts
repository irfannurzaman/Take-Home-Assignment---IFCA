import api from '../../../shared/api/api-client';

export const ManagementService = {
    async seedData() {
        const response = await api.post('/management/seed');
        return response.data;
    }
};
