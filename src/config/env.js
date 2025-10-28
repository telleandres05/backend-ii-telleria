import dotenv from "dotenv"

dotenv.config()

export default {
    port: process.env.PORT || 4000,
    url: process.env.URL,
    jwt_secret: process.env.JWT_SECRET,
}