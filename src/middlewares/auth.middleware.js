import passport from "passport"

export const passportCall = (strategy) => {
    return (req, res, next) => {
        passport.authenticate(strategy, { session: false }, (error, user, info) => {
            if (error) {
                return res.status(500).json({ error: error.message })
            }
            
            if (!user) {
                return res.status(401).json({ 
                    error: info ? info.message : 'No autenticado' 
                })
            }
            
            req.user = user
            next()
        })(req, res, next)
    }
}

export const authorization = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'No autenticado' })
        }
        
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'No autorizado' })
        }
        
        next()
    }
}