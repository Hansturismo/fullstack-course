const loginMsgContainer = document.querySelector(".login-message");

const name = "Sara";
const role = "Admin";
const lastLogin = "10:42 AM";
const daysSince = 3

loginMsgContainer.textContent = `Welcome back, ${name}! 
You are logged in as ${role}. 
Last login: ${lastLogin}. You've been away for ${daysSince} days`;
