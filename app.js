// let ism = "   nUrmuhammad     "
// console.log(ism.trim())
// console.log(ism.toLocaleLowerCase())
// console.log(ism.toLocaleUpperCase())

// let vagon = ["Poezd"]
// vagon.pop()
// vagon.push("Kupe")
// vagon.push("PLastkart")
// vagon.push("VIP")
// vagon.shift()
// console.log(vagon)

// let soz = "Men bugun Javascript darsida o'tiribman"
// console.log(soz.includes("Javascript"))

// let frontend = "Frontend zo'r soha"
// console.log(frontend.slice(8))

// let meva = "Olma pish, og'zimga tush"
// console.log(meva.replace("Olma", "Behi"))

// for (let i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i + "- Sizga ruxsat bor")
//     } else {
//         console.log(i + "- Siz uyda qoling")
//     }
// }

// let yigindi = 0
// for (let i = 1; i <= 100; i++) {
//     yigindi = yigindi + i;
// }
// console.log(yigindi)

// // let parol = ""
// // while (parol !== "12345") {
// //   parol = prompt("Parol nima?")
// // }
// // console.log("Xush kelibsiz")


// for (let i = 1; i <= 5; i++) {
//     console.log(i + "karrali jadvali")
//     for (let k = 1; k <= 10; k++) {
//         console.log(i + " * " + k + " = " + (i * k))
//     }
// }
// for (let i = 10; i >= 1; i--) {
//     console.log(i)
// }
// console.log("Raqeta uchdi!")

// let baholar = [45, 80, 100, 55, 70, 35]
// let kattaBaholar = []

// for (let i = 0; i < baholar.length; i++) {
//     if (baholar[i] > 60) {
//         kattaBaholar.push(baholar[i])
//     }
// }
// console.log(kattaBaholar)

// let mevalar = ["Olma", "Banan", "Gilos", "Shaftoli"]
// for (let i = 0; i < mevalar.length; i++) {
//     console.log(mevalar[i] + " uzunligi: " + mevalar[i].length)
// }

// let ismlar = ["Vali", "Sami", "Ali", "Hasan", "Husan"]
// for (let i = 0; i < ismlar.length; i++) {
//     if (ismlar[i] === "Ali") {
//         console.log("Ali topildi, u " + (i + 1) + "-o'rinda!")
//         break; 
//     }
// }

// let sonlar = [12, 45, 2, 89, 34, 6]
// let max = sonlar[0]
// for (let i = 1; i < sonlar.length; i++) {
//     if (sonlar[i] > max) {
//         max = sonlar[i]
//     }
// }
// console.log("Eng katta son: " + max)

// let mevalar2 = ["  olma", "banan  ", "  behi  "]
// let yangiMassiv = []
// for (let i = 0; i < mevalar2.length; i++) {
//     let tozalangan = mevalar2[i].trim().toUpperCase()
//     yangiMassiv.push(tozalangan)
// }
// console.log(yangiMassiv)