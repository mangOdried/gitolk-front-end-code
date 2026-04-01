const regs = {
    email: /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/,
    password: /^[a-zA-Z0-9]{6,12}$/,//6到12位数字或字母的密码
    username: /^[\u4E00-\u9FA5A-Za-z0-9]{3,12}$/

}

const vertify = (rule, value, reg, callback) => {
    if (value) {
        if (reg.test(value)) {
            callback();
        } else {
            callback(new Error("rule.message"));
        }
    } else {
        callback();
    }
}


export const Vertifys = {

    passwordCheck: (rule, value, callback) => {
        return vertify(rule.message = '6到12位数字或字母的密码', value, regs.password, callback);
    },
    emailCheck: (rule, value, callback) => {
        return vertify(rule.message = "邮箱格式错误", value, regs.email, callback);
    },
    usernameCheck: (rule, value, callback) => {
        return vertify(rule.message = "字母，汉字与数字组成，3到12字符", value, regs.username, callback);
    },

}