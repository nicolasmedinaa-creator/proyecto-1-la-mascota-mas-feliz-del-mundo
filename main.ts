basic.forever(function () {
    music.play(music.stringPlayable("G A B C5 F E D C ", 500), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Heart)
    basic.showString("NICOLAS")
    basic.showIcon(IconNames.Happy)
})
