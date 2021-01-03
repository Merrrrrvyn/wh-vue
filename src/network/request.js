import axios from 'axios'

export function request(config) {
    // 1.創建axios的實例
    const instance = axios.create({
        baseURL: 'http://10.62.22.40:9008',
        timeout: 5000
    })

    // 2.axios的攔截器
    // 2.1.請求攔截的作用
    // instance.interceptors.request.use(config => {
    //     console.log(config);
    //     // 1.比如config中的一些信息不符合服務器要求
    //     // 2.比如每次發送網絡請求的時候，都希望在界面中顯示一個請求的圖標
    //     // 3.某些網絡請求（比如登陸），必須攜帶一些特殊信息

    //     return config
    // }, err => {
    //     console.log(err);
    // })

    // 2.2.響應攔截
    instance.interceptors.response.use(res => {
        // console.log(res.data);
        return res.data;
    }, err => {
        console.log(err);
    })

    // 3.發送真正的網絡請求
    return instance(config) // instance本身就是一個Promise
}

export function login(config) {
    console.log('config', config);
    const instancel = axios.create({
        baseURL: 'http://10.62.22.40:3002',
        timeout: 5000
    })

    instancel.interceptors.response.use(res => {
        console.log('request.js --> res', res);
        return res.data;
    }, err => {
        console.log(err);
    })

    return instancel(config)
}