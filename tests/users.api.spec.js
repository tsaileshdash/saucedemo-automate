import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient.js';

test.describe('Users API Tests', () => {

    let apiClient;

    test.beforeEach(async ({ request }) => {
        apiClient = new ApiClient(request);
    });

    test('GET - Get all users', async () => {

        const response = await apiClient.getUsers();

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody.users)).toBeTruthy();
        expect(responseBody.users.length).toBeGreaterThan(0);
        expect(responseBody.users[0]).toHaveProperty('id');
    });

});