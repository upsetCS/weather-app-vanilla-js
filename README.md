# weather-app-vanilla-js
A weather app made using basic JS
Shows the weather using the Weather API

## About
Real-time weather web app using Basic JS (Vanilla JS)

A simple weather app using basic JavaScript. It uses a free API from [weatherapi](https://www.weatherapi.com/) with its useful JSON keys
in order to make the content visible on the page (text and the SVGs), turn the page into a night sky when the client searches for the weather of a country that is in a night period

### Screenshots
![Shot01](https://user-images.githubusercontent.com/124906353/218440706-64a5a2d1-b948-40eb-89cd-46bf39c03b58.PNG)

![Shot02](https://user-images.githubusercontent.com/124906353/218440715-a6596340-48e5-4ef1-8966-9277bb5c82c2.PNG)

![Shot03](https://user-images.githubusercontent.com/124906353/218440722-72bc79e5-cc9f-45f2-b471-f7167bad38bd.PNG)

![Shot04](https://user-images.githubusercontent.com/124906353/218440726-762a5a7c-e9e0-438c-ade3-b462b288f8b2.PNG)

![Shot05](https://user-images.githubusercontent.com/124906353/218440729-4ad4ae5f-17d6-4970-95da-64cbfd9647f1.PNG)

![Shot06](https://user-images.githubusercontent.com/124906353/218440731-7bba54d5-5b44-4491-82d7-91ef9dbfab24.PNG)

![Shot07](https://user-images.githubusercontent.com/124906353/218440740-5c85b07f-60bd-41a0-91ff-e444cf23dd24.PNG)

### Note
You MAYBE should have a problem with `Search` button. Don't worry. Just hit it multiple times (I don't know why it is acting like that)

### How to use
1. Enter the city you want in the search bar
2. Click `Search` button
3. Done!

### Keep the WeatherAPI key private on GitHub Pages

GitHub Pages is static hosting, so a key in `script.js` cannot be secret. This project uses `weather-proxy.js` as a Cloudflare Worker so the key stays server-side.

1. Rotate the WeatherAPI key that was previously committed to `script.js`; treat that old key as compromised.
2. In Cloudflare, create a Worker named `weather-proxy` and deploy the contents of `weather-proxy.js`.
3. In the Worker settings, add the secret `WEATHER_API_KEY` with your newly rotated WeatherAPI key.
4. Add the plain-text variable `ALLOWED_ORIGIN` with your GitHub Pages origin, such as `https://YOUR_USERNAME.github.io` (no repository path or trailing slash).
5. Copy the deployed Worker URL and replace `https://weather-proxy.YOUR_SUBDOMAIN.workers.dev` in `script.js` with that URL.
6. Push the updated `script.js` and `weather-proxy.js` to the branch used by GitHub Pages.

The Worker only accepts browser requests from the configured origin. The Worker URL is public by design; the WeatherAPI key is not sent to the browser.
