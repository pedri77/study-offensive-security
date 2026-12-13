(()=>{
  const link=document.getElementById('languageLink')
  const lang=document.documentElement.lang
  const key='security-observatory.language'
  function target(){
    const url=new URL(lang==='es'?'en.html':'./',location.href)
    url.search=location.search
    url.hash=location.hash
    link.href=url.href
  }
  target()
  window.addEventListener('hashchange',target)
  link.addEventListener('click',()=>{
    try{localStorage.setItem(key,link.hreflang)}catch{}
  })
  try{
    if(lang==='en')localStorage.setItem(key,'en')
    else if(localStorage.getItem(key)==='en'&&!location.pathname.endsWith('/index.html'))
      location.replace(link.href)
  }catch{}
})()
