window.onload = function () {
  let animate = true
  const X = 0
  const Y = 0
  let initialX = 0
  let initialY = 0
  let changedX = 0
  let changedY = 0
  let finalX = 0
  let finalY = 0

  const boxs = document.querySelectorAll('.box')

  const colors = ['blue', 'green', 'yellow', 'white', 'orange', 'red']

  const directions = ['front', 'back', 'right', 'left', 'up', 'down']

  for (const i of directions) {
    boxs.forEach((box) => {
      const direction = document.createElement('div')
      box.appendChild(direction)
      direction.classList.add(i)

      direction.setAttribute('style', `--clr:${colors[directions.indexOf(i)]}`)

      for (let j = 0; j < 9; j++) {
        const span = document.createElement('span')
        direction.appendChild(span)
        i !== 'back'
          ? span.classList.add(`${i}-${j}`)
          : span.classList.add(`${i}-${Math.floor(j / 3) * 3 + 2 - (j % 3)}`)
        j === 4 && span.classList.add('center')
      }

      direction
        .querySelector('span')
        .setAttribute('style', `--clr:${colors[directions.indexOf(i)]}`)
    })
  }

  let isKeyDown = false

  rotateCube(X, Y)

  document.addEventListener('mousedown', (e) => {
    finalX = changedX
    finalY = changedY
    animate = false
    isKeyDown = true
    initialX = e.clientX
    initialY = e.clientY
  })

  document.addEventListener('mouseup', () => {
    isKeyDown = false
    finalX = changedX
    finalY = changedY
  })

  document.addEventListener('mousemove', (e) => {
    if (!isKeyDown) return
    changedX = finalX + (e.clientX - initialX)
    changedY = finalY + (e.clientY - initialY)
    rotateCube(changedX, changedY)
  })

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Meta') return
    initialX = 0
    initialY = 0
    changedX = 0
    changedY = 0
    finalX = 0
    finalY = 0
    rotateCube(changedX, changedY)
  })

  // setTimeout(() => {
  // let changeX = 0,
  //     changeY = 0;
  // for (let i = 0; i < 1000; i++) {
  //     if (!animate) {
  //         break;
  //     }
  //     changeX += Math.random();
  //     changeY += Math.random();
  //     changedX = finalX + (changeX - initialX);
  //     changedY = finalY + (changeY - initialY);
  //     console.log(changedX, changedY);
  //     rotateCube(changedX, changedY);
  // }
  // }, 1000);

  function rotateCube (x, y) {
    const xValue = Math.floor(x / 2 - 30)
    const yValue = Math.floor(-y / 2 - 30)
    boxs.forEach((box) => {
      box.style.transform = `rotateX(${yValue}deg) rotateY(${xValue}deg)`
    })
  }

  const movesContainer = document.querySelector('.movesContainer')
  for (const run of ['', "'"]) {
    for (const i of directions) {
      const button = document.createElement('button')
      button.id = `${i[0].toUpperCase() + run}`
      button.innerHTML = button.id
      movesContainer.appendChild(button)
      button.addEventListener('mouseover', () => {
        rubix.display(`${button.innerHTML}`)
      })
      button.addEventListener('mousedown', () => {
        rubix.rotateFace(`${button.innerHTML}`)
      })
      button.addEventListener('mouseout', () => {
        rubix.display('')
      })
    }
  }

  const colorContainer = document.querySelector('.colorContainer')
  for (const i of colors) {
    const button = document.createElement('button')
    button.id = i
    button.style.backgroundColor = i
    colorContainer.appendChild(button)
    button.addEventListener('mouseover', () => {
      const spans = document.querySelectorAll('.selected')
      spans.forEach((span) => {
        document.querySelectorAll(`.main-cube .${span.classList[0]}`).forEach((span) => {
          span.classList.add('selected')
        })
      })
    })
    button.addEventListener('mouseout', () => {
      document.querySelectorAll('.main-cube .selected').forEach((span) => {
        span.classList.remove('selected')
      })
    })
    button.addEventListener('mousedown', () => {
      document.querySelectorAll('.main-cube .selected').forEach((span) => {
        let side
        switch (span.classList[0].split('-')[0]) {
          case 'front':
            side = 2
            break
          case 'back':
            side = 4
            break
          case 'up':
            side = 0
            break
          case 'down':
            side = 5
            break
          case 'left':
            side = 1
            break
          case 'right':
            side = 3
            break
        }
        rubix.cube[side][Math.floor(span.classList[0].split('-')[1] / 3)][
          span.classList[0].split('-')[1] % 3
        ] = Object.values(rubix.colors).indexOf(button.style.backgroundColor)
      })
      document.querySelectorAll('.selected').forEach((span) => {
        span.classList.remove('selected')
      })
    })
  }

  const miniCube = document.querySelector('.help .box')
  const spans = miniCube.querySelectorAll('span')
  spans.forEach((span) => {
    if (span.classList.contains('center')) return
    span.addEventListener('mousedown', () => {
      if (document.querySelectorAll('.selected').length >= 8) {
        span.classList.remove('selected')
      } else {
        span.classList.toggle('selected')
      }
    })
  })
}
