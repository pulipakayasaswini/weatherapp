function GetWeather(){
    let city=document.getElementById("city");
    showWeather(city.value);
}
async function showWeather(city){

const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '013879ad15msh47f27696269fb55p175cdfjsnf3b2084ba570',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	if(!response){
        throw new Error("wether not support");
    }
    const result = await response.json();
    getdata(result);
} catch (error) {
	console.error(error);
}
}
function getdata(result){
    let item=document.getElementById("main")
    item.innerHTML=`<p>${result.name}</p>
    <p>${result.main.temp}</p>`
}