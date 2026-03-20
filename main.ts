/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Daniel Brushett
 * Created on: March 20th
 * This program converts numbers to weight
*/

input.onButtonPressed(Button.A, function () {
    let grams = 260000
    let kilograms = grams / 1000

    basic.showString("260000g")
    basic.showString("=")
    basic.showString(kilograms + "kg")
})

input.onButtonPressed(Button.B, function () {
    let meters = 0.012
    let millimeters = meters * 1000

    basic.showString("0.012m")
    basic.showString("=")
    basic.showString(millimeters + "mm")
})

basic.showString("Ready")