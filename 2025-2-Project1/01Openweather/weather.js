weatherurl = "https://api.openweathermap.org/data/2.5/weather?q=Seoul&units=metric&appid=7d96bc5108f52b80e2d9075a369b9f35"

function getWeather(){
    // alert("getWeather가 수행됨")
    
     $.ajax({

        type: "GET",
        url: weatherurl

    }).done(function(response){
       
        alert("성공")
        alert("온도는 = " + response.main.temp + " " + "바람속도 = " + response.wind.speed + " " + "description = " + response.weather[0].description)
        console.log(response)
    }).fail(function(error){
       
        alert("실패")
    });
}

getWeather()