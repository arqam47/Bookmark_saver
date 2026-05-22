let nameInput = document.getElementById('bookmark-name')
let urlInput = document.getElementById('bookmark-url')
let list = document.getElementById('bookmark-list')
let btn = document.getElementById('add-bookmark')

let array = JSON.parse(localStorage.getItem('sites')) || []

renderUI()

btn.addEventListener('click', add)

function add (e) {
  e.preventDefault()
  let nameValue = nameInput.value.trim()
  let link = urlInput.value.trim()

  if (!nameValue || !link) {
    alert('Please enter both name and URL')
    return
  }

  const exists = array.some(item => item.texturl === link)
  if (exists) {
    alert('This bookmark already exists!')
    return
  }

  let obj = {
    id: Date.now(),
    text: nameValue,
    texturl: link
  }

  array.push(obj)

  localStorage.setItem('sites', JSON.stringify(array))

  renderUI()

  nameInput.value = ''
  urlInput.value = ''
}

function renderUI () {
  list.innerHTML = ''

  array.forEach(element => {
    let li = document.createElement('li')
    li.innerHTML = `
      <a href="${element.texturl}" target="_blank">${element.text}</a>
      <button onclick="deleteBookmark(${element.id})">Delete</button>
    `
    list.appendChild(li)
  })
}

function deleteBookmark (id) {
  array = array.filter(item => item.id !== id)

  localStorage.setItem('sites', JSON.stringify(array))

  renderUI()
}
