const CLIENT_ID = "PASTE_YOUR_CONSUMER_KEY_HERE";
const REDIRECT_URI = "http://localhost:3000/callback";

function login() {
  const url =
    `https://login.salesforce.com/services/oauth2/authorize` +
    `?response_type=code` +
    `&client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&scope=api refresh_token openid`;

  window.location.href = url;
}
