import { request } from './request'

export function getSecondFieldData() {
    return new Promise((resolve, reject) => {
        request({
            url: '/api/T_Fields/getSecondFieldData'
        }).then(res => {
            // console.log('getSecondFieldData:', res);
            resolve(res)
        }).catch(err => reject(err))
    })
}
