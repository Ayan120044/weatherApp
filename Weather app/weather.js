// apikey=19f4b25dc64c4080b15174602251109
const api="http://api.weatherapi.com/v1/forecast.json?key=19f4b25dc64c4080b15174602251109&days=7&aqi=yes&alerts=yes&q=";
let city=document.querySelector(".city");
let country=document.querySelector(".country");
let time=document.querySelector(".time");
let temp=document.querySelector("#temp > h1");
let icon_main=document.querySelector(".waether-img");
let condition_text=document.querySelector("#temp-subhead > h4");
let lat=document.querySelector(".lat");
let lon=document.querySelector(".lon");
let air_q=document.querySelector(".air-quality");
let wind_di=document.querySelector(".wind-dir");
let wind_sp=document.querySelectorAll(".wind-speed");
let humidity=document.querySelectorAll(".humidity");
let vis=document.querySelectorAll(".vis");
let press=document.querySelector("#press");
let dew=document.querySelectorAll(".dew");
let feels=document.querySelectorAll(".feels");
let percep=document.querySelector("#percep");
let uv=document.querySelector("#uv");
let tempf=document.querySelectorAll(".tempf");
let wind_gust=document.querySelector("#wind-gust");
let wind_chill=document.querySelector("#wind-chill");
let day_1=document.querySelector('#day-1');
let dt_1=document.querySelector('#date-1');
let day_2=document.querySelector('#day-2');
let dt_2=document.querySelector('#date-2');
let day_3=document.querySelector('#day-3');
let dt_3=document.querySelector('#date-3');
let day_4=document.querySelector('#day-4');
let dt_4=document.querySelector('#date-4');
let day_5=document.querySelector('#day-5');
let dt_5=document.querySelector('#date-5');
let day_6=document.querySelector('#day-6');
let dt_6=document.querySelector('#date-6');
let day_7=document.querySelector('#day-7');
let dt_7=document.querySelector('#date-7');
let forc_icon_1=document.querySelector(".icon-1");
let forc_icon_2=document.querySelector(".icon-2");
let forc_icon_3=document.querySelector(".icon-3");
let forc_icon_4=document.querySelector(".icon-4");
let forc_icon_5=document.querySelector(".icon-5");
let forc_icon_6=document.querySelector(".icon-6");
let forc_icon_7=document.querySelector(".icon-7");
let forc_temp_1=document.querySelector("#forc-temp-1");
let forc_temp_2=document.querySelector("#forc-temp-2");
let forc_temp_3=document.querySelector("#forc-temp-3");
let forc_temp_4=document.querySelector("#forc-temp-4");
let forc_temp_5=document.querySelector("#forc-temp-5");
let forc_temp_6=document.querySelector("#forc-temp-6");
let forc_temp_7=document.querySelector("#forc-temp-7");
let inp=document.querySelector('input');
let btn=document.querySelector('.btn');
let reload=document.querySelector('.r-icon');

btn.addEventListener('click',()=>{
    let val=inp.value;
    weatherdata(val);
    inp.value="";
});


reload.addEventListener('click',()=>{
    location.reload();
});


async function weatherdata(ct) {
    try {
        let res=await fetch(api+ct);
        let data=await res.json();
        // main
        console.log(data);
        city.textContent=data.location.name;
        // console.log(ct);
        if(data.location.country=="India"){
            country.textContent=data.location.region;
        }
        else{
            country.textContent=data.location.country;
        }
        let d=new Date(data.location.localtime);
        let localtime=data.location.localtime;
        let tm=localtime.split(" ");
        let months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"]
        time.textContent=`${d.getDate()} ${months[d.getMonth()]} ${tm[1]}`
       


        temp.textContent=Math.round(data.current.temp_c);
        iconUrl="https:"+data.current.condition.icon;
        icon_main.style.backgroundImage = `url(${iconUrl})`;
        condition_text.textContent=data.current.condition.text; 
        lat.textContent=Math.round(data.location.lat * 100) / 100;
        lon.textContent=Math.round(data.location.lon * 100) / 100;
        //info
        
        wind_di.textContent=data.current.wind_dir;
        
        air_q.textContent=data.current.air_quality['us-epa-index'];
        

        for (const el of wind_sp) {
            el.textContent=`${data.current.wind_kph} km/h`;
        }

        for (const el of humidity) {
            el.textContent=`${data.current.humidity}%`;
        }

        for (const el of vis) {
            el.textContent=`${data.current.vis_km} km`;
        }
        
        press.textContent=`${data.current.pressure_mb} mb`;
        for (const el of dew) {
           el.textContent=`${data.current.dewpoint_c} \u00B0C`; 
        }

        for (const el of feels) {
           el.textContent=`${Math.round(data.current.feelslike_c)} \u00B0C`;
        }

        percep.textContent=`${data.current.precip_mm} mm`;
        uv.textContent=Math.round(data.current.uv);

        for (const el of tempf) {
           el.textContent=`${Math.round(data.current.temp_f)} \u00B0F`;
        }

        wind_gust.textContent=`${data.current.gust_kph} km/h`;
        wind_chill.textContent=`${data.current.windchill_c} \u00B0C`;

        // forcast
        let forcast_1=data.forecast.forecastday[0];
        let date_1=new Date(forcast_1.date);
        let days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
        day_1.textContent=days[date_1.getDay()];
        dt_1.textContent=date_1.getDate();

        let forcast_2=data.forecast.forecastday[1];
        let date_2=new Date(forcast_2.date);
        day_2.textContent=days[date_2.getDay()];
        dt_2.textContent=date_2.getDate();

        let forcast_3=data.forecast.forecastday[2];
        let date_3=new Date(forcast_3.date);
        day_3.textContent=days[date_3.getDay()];
        dt_3.textContent=date_3.getDate();

        let forcast_4=data.forecast.forecastday[3];
        let date_4=new Date(forcast_4.date);
        day_4.textContent=days[date_4.getDay()];
        dt_4.textContent=date_4.getDate();

        let forcast_5=data.forecast.forecastday[4];
        let date_5=new Date(forcast_5.date);
        day_5.textContent=days[date_5.getDay()];
        dt_5.textContent=date_5.getDate();

        let forcast_6=data.forecast.forecastday[5];
        let date_6=new Date(forcast_6.date);
        day_6.textContent=days[date_6.getDay()];
        dt_6.textContent=date_6.getDate();

        let forcast_7=data.forecast.forecastday[6];
        let date_7=new Date(forcast_7.date);
        day_7.textContent=days[date_7.getDay()];
        dt_7.textContent=date_7.getDate();
         
        forc_icon_1.style.backgroundImage=`url(${data.forecast.forecastday[0].day.condition.icon})`;
        forc_icon_2.style.backgroundImage=`url(${data.forecast.forecastday[1].day.condition.icon})`;
        forc_icon_3.style.backgroundImage=`url(${data.forecast.forecastday[2].day.condition.icon})`;
        forc_icon_4.style.backgroundImage=`url(${data.forecast.forecastday[3].day.condition.icon})`;
        forc_icon_5.style.backgroundImage=`url(${data.forecast.forecastday[4].day.condition.icon})`;
        forc_icon_6.style.backgroundImage=`url(${data.forecast.forecastday[5].day.condition.icon})`;
        forc_icon_7.style.backgroundImage=`url(${data.forecast.forecastday[6].day.condition.icon})`;

        forc_temp_1.textContent=`${Math.round(data.forecast.forecastday[0].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[0].day.mintemp_c)} \u00B0C`;
        forc_temp_2.textContent=`${Math.round(data.forecast.forecastday[1].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[1].day.mintemp_c)} \u00B0C`;
        forc_temp_3.textContent=`${Math.round(data.forecast.forecastday[2].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[2].day.mintemp_c)} \u00B0C`;
        forc_temp_4.textContent=`${Math.round(data.forecast.forecastday[3].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[3].day.mintemp_c)} \u00B0C`;
        forc_temp_5.textContent=`${Math.round(data.forecast.forecastday[4].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[4].day.mintemp_c)} \u00B0C`;
        forc_temp_6.textContent=`${Math.round(data.forecast.forecastday[5].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[5].day.mintemp_c)} \u00B0C`;
        forc_temp_7.textContent=`${Math.round(data.forecast.forecastday[6].day.maxtemp_c)}/${Math.round(data.forecast.forecastday[6].day.mintemp_c)} \u00B0C`;



    } catch (err) {
        console.log('Error -',err);
    }
}
weatherdata("najibabad");