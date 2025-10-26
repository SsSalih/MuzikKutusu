class Music {
    constructor(title, singer, img, file) {
        this.title = title;
        this.singer = singer;
        this.img = img;
        this.file = file;
    }

    getName() {
        return this.title + " - " + this.singer;
    }
}


const musicList=[
    new Music("Aşığınım","fedon","1.jpg","1.mp3"),
    new Music("Onları da anlıyorum","sago","2.jpg","2.mp3"),
    new Music("Hasret","Sema","3.jpg","3.mp3"),
    new Music("Köprü ortasında","Kazım Koyuncu","4.jpg","4.mp3"),
    new Music("Unutlanlar","Farazi v kayyra","5.jpg","5.mp3")

]
