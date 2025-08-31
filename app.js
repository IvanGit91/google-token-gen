const { google } = require("googleapis");

const credentialFilename = "credentials.json";
const scopes = ["https://www.googleapis.com/auth/analytics.readonly"];
const scopesTrans = ["https://www.googleapis.com/auth/cloud-platform"];

const auth = new google.auth.GoogleAuth({keyFile: credentialFilename, scopes: scopes});
console.log("Auth: ", auth)
auth.getAccessToken().then(r => {
    console.log("Token:", r)
}).catch(e => {
    console.log("Error:", e)
})