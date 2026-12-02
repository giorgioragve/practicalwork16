const emailRaw = prompt("შეიყვანე ელფოსტა:");
let email = emailRaw.trim().toLowerCase()
let atIndex = email.indexOf('@');
let login = email.slice(0, atIndex);
let domain = email.slice(atIndex + 1);
let isGmail = domain.includes('gmail');
let hiddenEmail = `${login[0]}***@${domain}`

console.log(`ელფოსტა: ${email}`);
console.log(`სიგრძე: ${email.length}`);
console.log(`სახელი: ${login}`);
console.log(`დომენი: ${domain}`);
console.log(`Gmail-ია: ${isGmail}`);
console.log(`დამალული: ${hiddenEmail}`);
alert(`მადლობა! სიახლეებს გამოგიგზავნით მისამართზე ${hiddenEmail}`);