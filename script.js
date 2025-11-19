//let savol = prompt("so'z kiriting")
//let javob = confirm('sozni katta qilishni xohlase ha ni bosin agar kichik soz qilmoqchi bolsangiz yoq ni bosing')
//
//if (javob === true) {
//    alert(`siz so'zni katta qildingiz ${savol. toUpperCase()}` )
//} else {
//    alert(`siz sozni kichik qildingiz ${savol. toLowerCase()}`)
//}

//let savol = prompt('soz yozing')
//
//if (savol.length > 3) {
//    let kesish = confirm('sozni kesib berimi')
//    
//
//
//    if (kesish === true) {
//        let znachenie = +prompt('birinchi qiymat')
//        let znachenie2 = +prompt('ikkinchi qiymat')
//        savol.slice(znachenie, znachenie2)
//    } else if (kesish === false) {
//        alert(`sozni kesib berilmadi ${savol}`)
//    }
//
//} else {
//    alert('3ta soz uzunligi dan katta soz kiritig')
//}


let obj = {
    names: '',
    surname: '',
    ages: '',
    school: '',
    matematika: '',
    engilish: '',
    car: '',
    tel: '',
}

    obj.names = prompt('Names');
    obj.surname = prompt('Surname')
    obj.ages = prompt('Ages');
    obj.school = prompt('School');
    obj.matematika = prompt('Matematikaga borsmi');
    obj.engilish = prompt('Englishga borasmi');
    obj.car = prompt('qanaqa mashina yaxshi koras')
    obj.tel = prompt('tel raqam')

console.log(obj);

