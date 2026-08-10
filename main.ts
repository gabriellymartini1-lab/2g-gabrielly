input.onButtonPressed(Button.A, function () {
    radio.sendString("temp")
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("wake")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("luz")
})
radio.setGroup(1)
