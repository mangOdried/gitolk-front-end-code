export const Dates = {
    //转换数组中日期的函数
    //perpagedatas为数组
    //field为该数组中日期的属性名
    dateConversionMethod: (perpagedatas, field) => {
        for (const perpagedata of perpagedatas) {
            const date = new Date(perpagedata[field]);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            perpagedata[field] = `${year}-${month}-${day} ${hours}:${minutes}`;
        }
    }
    ,
    //转换单个日期数据函数
    singleDateConversion: (date1) => {
        const date = new Date(date1);
        const year = date.getFullYear();
        const month = date.getMonth() + 1; // 月份从 0 开始，需要加 1
        const day = date.getDate();
        return year + "-" + month + "-" + day;
    }
}