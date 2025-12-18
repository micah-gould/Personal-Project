const rubix = new Rubix(3)
let moves,
  moveList,
  input,
  run,
  solve,
  scramble,
  next,
  all,
  allDiv,
  nextDiv,
  solveDiv,
  runDiv,
  scrambleDiv,
  form,
  help,
  box,
  main

let render3D = true

let wait = true
setTimeout(() => {
  wait = false
}, 1000)
let runWait = false

const SCRAMBLE_LENGTH = 10
async function setup () {
  const CANVAS = createCanvas(800, 650, WEBGL)
  angleMode(DEGREES)
  CANVAS.center('horizontal')
  const start = Date.now()
  await storeStates(5)
  const end = Date.now()
  console.log(`Executed in ${end - start} ms`)
  // initialize();
  // collectData(5);
  // train();
  moves = rubix.scramble(SCRAMBLE_LENGTH)
  console.log(moves)
  rubix.rotateFace(moves)
  eventListeners()
}

function callback () {
  console.log(moves)
  help.style.pointerEvents = 'none'
  form.style.pointerEvents = 'none'
  nextDiv.style.display = 'inherit'
  allDiv.style.display = 'inherit'
  runDiv.style.display = 'none'
  scrambleDiv.style.display = 'none'
  solveDiv.style.display = 'none'
  moveList = moves.split(', ')
  rubix.display(moveList[0])
}

function eventListeners () {
  document.addEventListener('keydown', (e) => {
    if (runWait) return
    wait = true
    runWait = true
    switch (e.key) {
      case 'ArrowRight':
        rubix.rotateFace("Y'")
        if (!render3D) {
          wait = false
          runWait = false
          break
        }
        setTimeout(() => {
          wait = false
          setTimeout(() => {
            runWait = false
          }, 1000)
        }, 1000)
        break
      case 'ArrowLeft':
        rubix.rotateFace('Y')
        if (!render3D) {
          wait = false
          runWait = false
          break
        }
        setTimeout(() => {
          wait = false
          setTimeout(() => {
            runWait = false
          }, 1000)
        }, 1000)
        break
      case 'ArrowUp':
        rubix.rotateFace('X')
        wait = false
        runWait = false
        break
      case 'ArrowDown':
        rubix.rotateFace("X'")
        wait = false
        runWait = false
        break
      case 'Enter':
        render3D = !render3D
        wait = false
        runWait = false
        break
      default:
        wait = false
        runWait = false
    }
  })

  input = document.getElementById('moves')
  run = document.querySelector('.run')
  run.addEventListener('mousedown', () => {
    moves = input.value
    callback()
  })
  solve = document.querySelector('.solve')
  solve.addEventListener('mousedown', () => {
    wait = true
    moves = rubix.solve(rubix.cube)
    wait = false
    input.value = moves
    callback()
  })
  scramble = document.querySelector('.scramble')
  scramble.addEventListener('mousedown', () => {
    rubix.reset()
    moves = rubix.scramble(SCRAMBLE_LENGTH)
    input.value = moves
    callback()
  })
  next = document.querySelector('.next')
  next.addEventListener('mousedown', () => {
    rubix.rotateFace(moveList[0])
    moveList.shift()
    rubix.display(moveList[0])
    if (moveList.length === 0) {
      input.value = ''
      help.style.pointerEvents = 'auto'
      form.style.pointerEvents = 'auto'
      nextDiv.style.display = 'none'
      allDiv.style.display = 'none'
      solveDiv.style.display = 'inherit'
      runDiv.style.display = 'inherit'
      scrambleDiv.style.display = 'inherit'
    }
  })
  all = document.querySelector('.all')
  all.addEventListener('mousedown', () => {
    rubix.rotateFace(moveList)
    rubix.display('')
    input.value = ''
    help.style.pointerEvents = 'auto'
    form.style.pointerEvents = 'auto'
    nextDiv.style.display = 'none'
    allDiv.style.display = 'none'
    solveDiv.style.display = 'inherit'
    runDiv.style.display = 'inherit'
    scrambleDiv.style.display = 'inherit'
  })
  nextDiv = document.querySelector('.button-inner:has(.next)')
  solveDiv = document.querySelector('.button-inner:has(.solve)')
  runDiv = document.querySelector('.button-inner:has(.run)')
  scrambleDiv = document.querySelector('.button-inner:has(.scramble)')
  allDiv = document.querySelector('.button-inner:has(.all)')
  form = document.querySelector('.form')
  help = document.querySelector('.help')
  box = document.querySelector('.box')
  main = document.querySelector('main')
}

function draw () {
  if (wait) return
  if (render3D) {
    box.style.display = ''
    main.style.display = 'none'
    rubix.render3D()
  } else {
    box.style.display = 'none'
    main.style.display = ''
    rubix.render2D()
  }
}
