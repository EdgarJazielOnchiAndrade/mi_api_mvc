// middlewares/auth.js
const TOKEN_VALIDO = 'TADW-SEM6-2024';

module.exports = function(req, res, next) {
    // 1. Obtener token del header
    const tokenRecibido = req.headers['authorization'];
    
    // 2. ¿Existe el header?
    if (!tokenRecibido) {
        return res.status(401).json({ 
            error: 'Unauthorized: No se envió token' 
        });
    }
    
    // 3. ¿Es correcto el token?
    if (tokenRecibido !== `Bearer ${TOKEN_VALIDO}`) {
        return res.status(403).json({ 
            error: 'Forbidden: Token inválido' 
        });
    }
    
    // 4. Acceso permitido
    next(); // Continúa al Controller
};