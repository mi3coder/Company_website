import generateToken from '../utils/generateToken.js'
export function login(request, response) { const { email, password } = request.body; if (!email || !password) return response.status(400).json({ message: 'Email and password are required.' }); return response.json({ token: generateToken(), email, role: 'admin' }) }
