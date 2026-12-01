const jwt = require('jsonwebtoken');

const user = {
    id: 1,
    username: 'student'
};

const secret = 'demo-secret';

// Generate token
const token = jwt.sign(user, secret, { expiresIn: '1h' });
console.log('Generated Token:', token);

// Decode token
const decoded = jwt.decode(token);
console.log('Decoded Token:', decoded);

// Verify token
const verified = jwt.verify(token, secret);
console.log('Verified Token:', verified);