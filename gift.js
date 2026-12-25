
async function start(){
 const bytes=str=>Uint8Array.from(atob(str),x=>x.charCodeAt(0))
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(location.hash.slice(1).match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt'])
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes('wWlRbqJSjKv0hDH3')},key,bytes('wY2xtv3cPRnlVwGQAH10yhvciBA1GBmnQJ7fjVNhmWpZw6lj/agRojAaNJ4yfOpNgcbTTKDyauz8g5zRtFo4MIjPJoA2pJoX9tANVqbJZWtvjnfkbZmerrZSs2812QD12advDhMz+yZuqZDSW/4Ir+7Q+6/9zUYznog3/vJHhyjnpcDm3f15g5Z6T7cNiIVWQm3+Hw1fjl6+LNwmYjs3uRmBdltVFx7hVNWp+pSp9mghN/iNhsoePLc0B+8wUgIIySuDvZmtVOPzQxPePAELzFn0cq1GzU+4NqC3VCKuRctLoO7kW0bHsZbCvXwMMFc6WKZg3EfBRjcgdF0Tyt+g2hl8JXiIyK9IpAwmJgV0A5Apx0OR0IWQLi4s2qpmR29hQWZG7Q76hrsSjUErglwiqZ4AymFb9TuvNPucQ9genTDkC0gcNWkReIoxoZneoy2Ie2NgUBg5I+fOtfLBym018cjJ0HmXpCi543Z4Xj5IAixLi87pph3jQeOhBApE5itcSb9ATdw7y27voKQGKhdU00kNvxw0ueqAPKwWIBpiqHdOgfZK3pw7bVFWtyEHu8Y/Mmv5leUNTcdpUQBe/5L/eJQOyKwI8/h88FY3qDm85sXWjQuUp08Tl/F9ridVYha+icpzQQxx7wK5VMxQgL//MQ+6scdjit6rPr0NdVo+BO2n4B4FhZH42q7EcdHr1wcDh6f4ZbxPWm1nbPJ1UBZPIhR9frFkZdTF1uiwEvcWGg=='))
 window.christmasConfig=JSON.parse(new TextDecoder().decode(data))
 const script=document.createElement('script');script.src='app.bundle.js';document.body.append(script)
}
start().catch(()=>document.querySelector('#title').textContent='请用完整的礼物链接打开')
window.onhashchange=()=>location.reload()
