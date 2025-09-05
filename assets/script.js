let advice = document.querySelector('.advice')

advice.addEventListener('click', randomAdvice )

async function randomAdvice() {
    const url = 'https://api.adviceslip.com/advice'
    const res = await fetch(url)
    const json = await res.json()
    console.log(json)
    let advicenumber = document.querySelector("p")
    let quote = document.querySelector("h1")
    advicenumber.textContent = `ADVICE #${json.slip.id}`
    quote.textContent = `${json.slip.advice}`
}