// const firstReq = new XMLHttpRequest();
// firstReq.addEventListener('load', function() {
// 	console.log('FIRST REQUEST WORKED!!!');
// 	const data = JSON.parse(this.responseText);
// 	const filmURL = data.results[0].films[0];
// 	const filmReq = new XMLHttpRequest();
// 	filmReq.addEventListener('load', function() {
// 		console.log('SECOND REQUEST WORKED!!!');
// 		const filmData = JSON.parse(this.responseText);
// 		console.log(filmData.title);s
// 	});
// 	filmReq.addEventListener('error', function(e) {
// 		console.log('ERROR!!', e);
// 	});
// 	filmReq.open('GET', filmURL);
// 	filmReq.send();
// });
// firstReq.addEventListener('error', (e) => {
// 	console.log('ERROR!!!!!!');
// });
// firstReq.open('GET', 'https://swapi.co/api/planets/');
// firstReq.send();
// console.log('Request Sent!');

// since we used the code body twice in our fetch, we can write it as its own function and call it in the fetch block to clean up code (DRY)
const checkStatusAndParse = (response) => {
//response.json will read the body stream to completion
//response.json will return another promise
// this conditional will check that the response is ok status 200 because we only want to attempt parsing if this is the case. we don't want to attempt parsing a status 404.
	if (!response.ok)
		// if you throw an error within a .then, it will trigger a callback in the .catch
		throw new Error(`Status Error Code: ${response.status}`);
	return response.json();	
};

// we can also write a separate function to print the planet names. in order to keep the chain of .thens moving, we can return Promise.resolve(data.next) in this function.
const printPlanets = (data) => {
	console.log(data);
	console.log('Loading 10 more planets...');
	for (let planet of data.results) {
		console.log(planet.name);
	}
	return Promise.resolve(data.next);
};

// we received the url we need when we returned data.next in the printPlanets function. we can pass that url through this new function to return fetch, which will return a promise.
const fetchNextPlanets = (url) => {
	return fetch(url);
}

// fetch method takes one argument (path) and returns a promise which is either resolved or rejected so we can use then and catch with returned data.
// the promise returned is a response object.
fetch('https://swapi.dev/api/planets/')
	.then(checkStatusAndParse)
	.then(printPlanets)
	.then(fetchNextPlanets)
	.then(checkStatusAndParse)
	.then(printPlanets)
	// we threw an error in the initial .then, which we now have access to in this .catch
	.catch((err) => {
	console.log("Something went wrong with fetch!");
	console.log(err);
});