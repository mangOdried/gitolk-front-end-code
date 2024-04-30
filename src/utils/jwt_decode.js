// 引入 jwt-decode 库
import { jwtDecode } from "jwt-decode";

/**
 * 解析 JWT 并获取其中的 subject 值
 * @param {string} token - JWT token
 * @returns {string} - JWT 中的 subject 值
 */
export function decodeJwtAndGetSubject(token) {
    try {
        // 解析 JWT
        const decodedToken = jwtDecode(token);
        // 获取 subject 值
        const subject = decodedToken.sub;
        return subject;
    } catch (error) {
        console.error("JWT 解析失败：" + error);
        return "";
    }
}
