

//carousel

//Array storage class
let carouselArr = [];
let contador = 0;

//class Carousel
class Carousel {

    constructor(img,texto,link){
        this.img = img;
        this.texto = texto;
        this.link = link;
    }
      
    static Start(arr){
        if(arr){

            if(arr && arr.length > 0){
                Carousel._arr = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); },5000);
            }
            
        }
    }
    static Next(){
         clearInterval(Carousel._interval); // Limpa o intervalo atual
        const img = document.getElementById("carousel");
        const title = document.getElementById("carousel-title");
        const atual = Carousel._arr[Carousel._sequence];
        carousel.innerHTML = `<img src="img/${atual.img}" alt="">`;
        title.innerHTML = atual.texto;
        Carousel._sequence++;
        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence = 0;
        }
          Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000); // Reinicia o intervalo
    
    }
    
      static anterior(){
        clearInterval(Carousel._interval); // Limpa o intervalo atual
        Carousel._sequence--;
        if(Carousel._sequence < 0){
            Carousel._sequence = Carousel._size - 1;
        }
        const atual = Carousel._arr[Carousel._sequence];
        document.getElementById("carousel").innerHTML = `<img src="img/${atual.img}" alt="">`;
        document.getElementById("carousel-title").innerHTML = atual.texto;
        Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000); // Reinicia o intervalo
    }
  
};

