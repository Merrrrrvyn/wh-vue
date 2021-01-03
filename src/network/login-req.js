import { login } from './request'

export function loginreq() {
    return new Promise((resolve, reject) => {
        login({
            url: '/api/users/login',
            method: 'POST',
            data: {
                "domain": "WCD",
                "plant": "",
                "username": "D19070071",
                "password": "U2FsdGVkX1++AUTPQPixcHLkB1tIyjLesIzS2Oqcsqg="
            }
        }).then(res => resolve(res))
            .catch(err => reject(err))
    })
}