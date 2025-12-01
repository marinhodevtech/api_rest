const http = require('http');

const BASE_URL = 'http://localhost:3000/games';
const API_KEY = 'mysecretkey';

const request = (method, path, data = null, headers = {}) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: `/games${path}`,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, body: body ? JSON.parse(body) : {} });
                } catch (e) {
                    resolve({ status: res.statusCode, body });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
};

const runTests = async () => {
    try {
        console.log('--- Starting API Tests (MongoDB & Portuguese Fields) ---');

        // 1. List Games (Initial)
        console.log('\n1. GET /games (List - Initial)');
        const list1 = await request('GET', '');
        console.log('Status:', list1.status);
        console.log('Body:', list1.body);

        // 2. Create Game (Unauthorized)
        console.log('\n2. POST /games (Unauthorized)');
        const createUnauth = await request('POST', '', { titulo: 'Test' });
        console.log('Status:', createUnauth.status); // Should be 401

        // 3. Create Game (Authorized)
        console.log('\n3. POST /games (Authorized)');
        const newGame = { titulo: 'God of War', genero: 'Action', plataforma: 'PS4', lancamento: 2018 };
        const createAuth = await request('POST', '', newGame, { 'x-api-key': API_KEY });
        console.log('Status:', createAuth.status);
        console.log('Body:', createAuth.body);
        const gameId = createAuth.body._id; // Mongoose uses _id

        if (!gameId) {
            console.error('Failed to create game, stopping tests.');
            return;
        }

        // 4. Get Game Details
        console.log(`\n4. GET /games/${gameId} (Details)`);
        const details = await request('GET', `/${gameId}`);
        console.log('Status:', details.status);
        console.log('Body:', details.body);

        // 5. Update Game
        console.log(`\n5. PUT /games/${gameId} (Update)`);
        const updateData = { titulo: 'God of War Ragnarok', lancamento: 2022 };
        const update = await request('PUT', `/${gameId}`, updateData, { 'x-api-key': API_KEY });
        console.log('Status:', update.status);
        console.log('Body:', update.body);

        // 6. Delete Game
        console.log(`\n6. DELETE /games/${gameId} (Delete)`);
        const del = await request('DELETE', `/${gameId}`, null, { 'x-api-key': API_KEY });
        console.log('Status:', del.status);
        console.log('Body:', del.body);

        // 7. List Games (Final)
        console.log('\n7. GET /games (List - Final)');
        const list2 = await request('GET', '');
        console.log('Status:', list2.status);
        console.log('Body:', list2.body);

        console.log('\n--- Tests Completed ---');
    } catch (error) {
        console.error('Test failed:', error);
    }
};

// Wait for server to start (simple delay)
setTimeout(runTests, 3000);
