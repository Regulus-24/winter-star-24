
async function start(){
 const bytes=str=>Uint8Array.from(atob(str),x=>x.charCodeAt(0))
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(location.hash.slice(1).match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt'])
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes('4PpiFzS6Cn5WxBJS')},key,bytes('sDyAWBU+LK9Ehdl24wDNtaLp3E8DHJAhLORr2yD+K7hrrXvzPD0pPdcO91FS9YD3pCSyGlBYfC+2HEexLSXRBnbfQo4Frtm4NES+xxTUMJFx3xriurGKzEVjKFESS85SVFmJdH9zW0BApbJYcEZYcKE7HD95JmMzERuVt7ezYmNyQ6vhDiztxTjiwoBQEhV4HJHwKbwqi2eibgHTuvFLacFnh5FtojVuZsTEXC+ilPCyVj8oEXQ0eajdt81VV8JTaO6SrPO8iXyIIPj5dXmIPWKs7uTgLq/1mhZxMt5NlsH5Pn9wiowmCD4gaLFpMiLe42gtAYpMhZDgaaHLFaRM16WkrmozO8h3JHNbwzjMpews2/nvQqQvpz/yBKrvrqxRWu1bvmJZ4fl6kO3QdKFax8selPVLdOBEzFT0FxjCZVi8ZiGXB60Rvc9qbfwOUVnF7DKEF6QhU2WiUpnuf4f9Snrf9+PNLVcD5byvrriaP5OaZ+WUPg9uKMRJ6CsSDHeFbC3Ek1ghdPDHrkxF/J/+Ofp5K0IkZSyoraQYXhVGBPbikkx6qSgLs1TbnA7OrcM/SKI31UW7lOK2cSqjjA8kG7m8eHhA2xMTY/PsL/qusiiBHQafoqoPQ5Qssk2BSHhBn8bpylygN3SL4m1NxLgvOofqQ5LbT9D9Wk/aXI0RvHhR5scqssS1O7FUJYCw2O7Skva2oXpL1uFvmdUj4oCyu2bDEGxZW/B9Y6tLyMr35Q=='))
 window.christmasConfig=JSON.parse(new TextDecoder().decode(data))
 const script=document.createElement('script');script.src='app.bundle.js';document.body.append(script)
}
start().catch(()=>document.querySelector('#title').textContent='请用完整的礼物链接打开')
window.onhashchange=()=>location.reload()
