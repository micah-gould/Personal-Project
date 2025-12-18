class Rubix {
  constructor (size) {
    this.size = size
    this.cube = []
    // creating a new 3D array for any size of rubix cube
    for (let i = 0; i < 6; i++) {
      this.cube.push([])
      for (let j = 0; j < this.size; j++) {
        this.cube[i].push([])
        for (let k = 0; k < this.size; k++) {
          this.cube[i][j].push(i)
        }
      }
    }
    this.colors = {
      // list of the colors to use for the cube
      0: 'orange',
      1: 'white',
      2: 'blue',
      3: 'yellow',
      4: 'green',
      5: 'red'
    }
    this.moves = {
      0: 'U',
      1: "U'",
      2: 'L',
      3: "L'",
      4: 'F',
      5: "F'",
      6: 'R',
      7: "R'",
      8: 'B',
      9: "B'",
      10: 'D',
      11: "D'",
      12: 'U2',
      13: 'L2',
      14: 'F2',
      15: 'R2',
      16: 'B2',
      17: 'D2',
      18: 'S',
      19: "S'",
      20: 'M',
      21: "M'",
      22: 'E',
      23: "E'",
      24: 'S2',
      25: 'M2',
      26: 'E2',
      27: 'Y',
      28: "Y'",
      29: 'X',
      30: "X'"
    }
    this.LENGTH = 50 // size of each cubelet in pixels
  }

  render3D () {
    const side = document.querySelector('.main-cube').classList.value
    let val
    window.innerWidth / (1920 / 350) < 200
      ? (val = 200)
      : (val = window.innerWidth / (1920 / 350))
    const container = document.querySelector(`.${side} .container`)
    container.setAttribute('style', `width: ${val}px; height: ${val}px`)
    const front = document.querySelector(`.${side} .front`)
    front.setAttribute('style', `--width:${val / 2}px;`)
    const back = document.querySelector(`.${side} .back`)
    back.setAttribute('style', `--width:${-val / 2}px;`)

    const side2 = document.querySelector('.cubeContainer').classList.value
    const val2 = val / 3
    const container2 = document.querySelector(`.${side2} .container`)
    container2.setAttribute('style', `width: ${val2}px; height: ${val2}px`)
    const front2 = document.querySelector(`.${side2} .front`)
    front2.setAttribute('style', `--width:${val2 / 2}px;`)
    const back2 = document.querySelector(`.${side2} .back`)
    back2.setAttribute('style', `--width:${-val2 / 2}px;`)

    const directions = ['up', 'left', 'front', 'right', 'back', 'down']
    const box = document.querySelectorAll('.box')
    for (let a = 0; a < box.length; a++) {
      let unit
      a === 0 ? (unit = val) : (unit = val2)
      let x = 0
      let y = 0
      let z = 0
      for (const i of directions) {
        const direction = box[a].querySelectorAll(`.${i}`)
        direction.forEach((direction_) => {
          if (i === 'back') {
            z = 2
          } else {
            z = 0
          }
          const span = direction_.querySelectorAll('span')
          span.forEach((piece) => {
            if (i === 'back') {
              piece.setAttribute(
                'style',
                                `--clr:${this.colors[this.cube[x][y][z]]}; width: ${
                                    unit / 3.4
                                }px; height: ${unit / 3.4}px`
              )
              z--
              if (z === -1) {
                z = 2
                y++
              }
            } else {
              piece.setAttribute(
                'style',
                                `--clr:${this.colors[this.cube[x][y][z]]}; width: ${
                                    unit / 3.4
                                }px; height: ${unit / 3.4}px`
              )
              z++
              if (z === 3) {
                z = 0
                y++
              }
            }
          })
          y = 0
          x++
        })
      }
    }
  }

  render2D () {
    strokeWeight(5)
    translate(-4 * this.LENGTH, -4 * this.LENGTH)
    // let height = Math.cos((30 * PI) / 180);
    // let width = Math.cos((45 * PI) / 180);
    for (let i = 0; i < this.cube.length; i++) {
      if (i === 0) {
        // shearX(-45);
        // rotateX(30);
        translate(3 * this.LENGTH, 0)
      } else if (i === 3) {
        // shearY(-45);
        // rotateY(30);
      } else if (i === 4) {
        // translate(-width * this.LENGTH, (height - 3) * this.LENGTH);
      } else if (i === this.cube.length - 1) {
        translate(-3 * 3 * this.LENGTH, 3 * this.LENGTH)
      }
      for (let j = 0; j < this.cube[i].length; j++) {
        for (let k = 0; k < this.cube[i][j].length; k++) {
          fill(this.colors[this.cube[i][j][k]])
          rect(0, 0, this.LENGTH, this.LENGTH)
          translate(this.LENGTH, 0)
        }
        translate(-3 * this.LENGTH, this.LENGTH)
      }
      if (i === 0 || i === this.cube.length) {
        if (i === 0) {
          // rotateX(-30);
          // shearX(45);
        }
        translate(-3 * this.LENGTH, 0)
      } else {
        if (i === 3) {
          // rotateY(-30);
          // shearY(45);
        }
        if (i === 4) {
          // translate(width * this.LENGTH, (3 - height) * this.LENGTH);
        }
        translate(3 * this.LENGTH, -3 * this.LENGTH)
      }
    }

    const side = document.querySelector('.cubeContainer').classList.value
    let val
    window.innerWidth / (1920 / 350) < 200
      ? (val = 200 / 3)
      : (val = window.innerWidth / (1920 / 350) / 3)
    const container = document.querySelector(`.${side} .container`)
    container.setAttribute('style', `width: ${val}px; height: ${val}px`)
    const front = document.querySelector(`.${side} .front`)
    front.setAttribute('style', `--width:${val / 2}px;`)
    const back = document.querySelector(`.${side} .back`)
    back.setAttribute('style', `--width:${-val / 2}px;`)

    const directions = ['up', 'left', 'front', 'right', 'back', 'down']
    const box = document.querySelector('.help .box')
    let x = 0
    let y = 0
    let z = 0
    for (const i of directions) {
      const direction = box.querySelectorAll(`.${i}`)
      direction.forEach((direction_) => {
        if (i === 'back') {
          z = 2
        } else {
          z = 0
        }
        const span = direction_.querySelectorAll('span')
        span.forEach((piece) => {
          if (i === 'back') {
            piece.setAttribute(
              'style',
                            `--clr:${this.colors[this.cube[x][y][z]]}; width: ${
                                val / 3.4
                            }px; height: ${val / 3.4}px`
            )
            z--
            if (z === -1) {
              z = 2
              y++
            }
          } else {
            piece.setAttribute(
              'style',
                            `--clr:${this.colors[this.cube[x][y][z]]}; width: ${
                                val / 3.4
                            }px; height: ${val / 3.4}px`
            )
            z++
            if (z === 3) {
              z = 0
              y++
            }
          }
        })
        y = 0
        x++
      })
    }
  }

  rotateFace (moves) {
    const box = document.querySelector('.box')
    let rotation, angle
    if (typeof moves === 'object') {
      var movesList = moves
    } else if (moves.length > 1) {
      var movesList = moves.split(', ')
    } else {
      var movesList = [moves]
    }
    let new_cube = this.cube
    for (const i in movesList) {
      switch (movesList[i]) {
        case this.moves[0]:
          new_cube = rotateTopClockwise(new_cube)
          break
        case this.moves[1]:
          new_cube = rotateTopCounterClockwise(new_cube)
          break
        case this.moves[2]:
          new_cube = rotateLeftClockwise(new_cube)
          break
        case this.moves[3]:
          new_cube = rotateLeftCounterClockwise(new_cube)
          break
        case this.moves[4]:
          new_cube = rotateFrontClockwise(new_cube)
          break
        case this.moves[5]:
          new_cube = rotateFrontCounterClockwise(new_cube)
          break
        case this.moves[6]:
          new_cube = rotateRightClockwise(new_cube)
          break
        case this.moves[7]:
          new_cube = rotateRightCounterClockwise(new_cube)
          break
        case this.moves[8]:
          new_cube = rotateBackClockwise(new_cube)
          break
        case this.moves[9]:
          new_cube = rotateBackCounterClockwise(new_cube)
          break
        case this.moves[10]:
          new_cube = rotateBottomClockwise(new_cube)
          break
        case this.moves[11]:
          new_cube = rotateBottomCounterClockwise(new_cube)
          break
        case this.moves[12]:
          new_cube = rotateTopClockwise(new_cube)
          new_cube = rotateTopClockwise(new_cube)
          break
        case this.moves[13]:
          new_cube = rotateLeftClockwise(new_cube)
          new_cube = rotateLeftClockwise(new_cube)
          break
        case this.moves[14]:
          new_cube = rotateFrontClockwise(new_cube)
          new_cube = rotateFrontClockwise(new_cube)
          break
        case this.moves[15]:
          new_cube = rotateRightClockwise(new_cube)
          new_cube = rotateRightClockwise(new_cube)
          break
        case this.moves[16]:
          new_cube = rotateBackClockwise(new_cube)
          new_cube = rotateBackClockwise(new_cube)
          break
        case this.moves[17]:
          new_cube = rotateBottomClockwise(new_cube)
          new_cube = rotateBottomClockwise(new_cube)
          break
        case this.moves[27]:
          if (!render3D) {
            new_cube = rotateCubeLeft(new_cube)
            break
          }
          rotation = box.style.transform.split(' ')
          angle = parseInt(
            rotation[1][8] + rotation[1][9] + rotation[1][10] + rotation[1][11]
          )
          box.style.transform = `${rotation[0]} rotateY(${angle - 90}deg) `
          setTimeout(() => {
            new_cube = rotateCubeLeft(new_cube)
            box.style.transition = 'none'
            box.style.transform = `${rotation[0]} rotateY(${angle}deg) `
            setTimeout(() => {
              box.style.transition = 'all 1s ease-out'
            }, 1000)
          }, 1000)
          break
        case this.moves[28]:
          if (!render3D) {
            new_cube = rotateCubeRight(new_cube)
            break
          }
          rotation = box.style.transform.split(' ')
          angle = parseInt(
            rotation[1][8] + rotation[1][9] + rotation[1][10] + rotation[1][11]
          )
          box.style.transform = `${rotation[0]} rotateY(${angle + 90}deg) `
          setTimeout(() => {
            new_cube = rotateCubeRight(new_cube)
            box.style.transition = 'none'
            box.style.transform = `${rotation[0]} rotateY(${angle}deg) `
            setTimeout(() => {
              box.style.transition = 'all 1s ease-out'
            }, 1000)
          }, 1000)
          break
        case this.moves[29]:
          new_cube = rotateCubeUp(new_cube)
          break
        case this.moves[30]:
          new_cube = rotateCubeDown(new_cube)
          break
      }
    }
    return new_cube
  }

  scramble (moveCount) {
    let moves = ''
    let lastMove
    for (let i = 0; i < moveCount; i++) {
      let int = Math.floor(Math.random() * 12)
      while (this.moves[int][0] === lastMove || this.moves[int][0] + "'" === lastMove) {
        int = Math.floor(Math.random() * 12)
      }
      lastMove = this.moves[int]
      moves += this.moves[int]
      i != moveCount - 1 ? (moves += ', ') : (moves += '')
    }
    return moves
  }

  solve (cube) {
    const START = Date.now()
    let moves = ''
    for (let i = 0; i <= 5; i++) {
      for (let j = 0; j < 12 ** i; j++) {
        const testCube = new Rubix(3)
        testCube.cube = cube.slice().map((i) => i.slice().map((j) => j.slice()))
        let testMoves
        testCube.cube[2][1][1] === 1
          ? (testMoves = "Y' ")
          : testCube.cube[2][1][1] === 3
            ? (testMoves = 'Y ')
            : testCube.cube[2][1][1] === 4
              ? (testMoves = "Y' ")
              : (testMoves = '')
        testMoves += testCube.controledScramble(i, j)
        testCube.rotateFace(testMoves)
        let str = ''
        for (let x = 0; x < testCube.cube.length; x++) {
          for (let y = 0; y < testCube.cube[x].length; y++) {
            for (let z = 0; z < testCube.cube[x][y].length; z++) {
              str += testCube.cube[x][y][z] + ','
            }
          }
        }
        if (isStored(str)) {
          i === 0 ? (moves = '') : (moves = `${testMoves}, `)
          let solveMoves = getMoves(str)
          solveMoves = solveMoves.split(', ')
          for (let k = solveMoves.length - 1; k >= 0; k--) {
            moves += solveMoves[k][0]
            if (solveMoves[k][1] !== "'") {
              moves += "'"
            }
            if (k !== 0) {
              moves += ', '
            }
          }
          const END = Date.now()
          console.log(`Executed in: ${END - START} ms`)
          return moves
        }
      }
    }
    return "Can't Solve"
  }

  reset () {
    this.cube = []
    // creating a new 3D array for any size of rubix cube
    for (let i = 0; i < 6; i++) {
      this.cube.push([])
      for (let j = 0; j < this.size; j++) {
        this.cube[i].push([])
        for (let k = 0; k < this.size; k++) {
          this.cube[i][j].push(i)
        }
      }
    }
    const spans = document.querySelectorAll('.span')
    spans.forEach((span) => {
      span.innerHTML = ''
    })
  }

  display (move) {
    const front = document.querySelectorAll('.front  span')
    front.forEach((span) => {
      span.innerHTML = ''
    })
    const right = document.querySelectorAll('.right span')
    right.forEach((span) => {
      span.innerHTML = ''
    })
    const up = document.querySelectorAll('.up span')
    up.forEach((span) => {
      span.innerHTML = ''
    })
    const left = document.querySelectorAll('.left span')
    left.forEach((span) => {
      span.innerHTML = ''
    })
    const back = document.querySelectorAll('.back span')
    back.forEach((span) => {
      span.innerHTML = ''
    })
    const down = document.querySelectorAll('.down span')
    down.forEach((span) => {
      span.innerHTML = ''
    })

    const leftImg = document.createElement('img')
    leftImg.src = 'arrowLeft.png'

    const rightImg = document.createElement('img')
    rightImg.src = 'arrowRight.png'

    const upImg = document.createElement('img')
    upImg.src = 'arrowUp.png'

    const downImg = document.createElement('img')
    downImg.src = 'arrowDown.png'

    switch (move) {
      case this.moves[0]:
        for (let i = 0; i < 9; i++) {
          if (i < 3) {
            front[i].appendChild(leftImg.cloneNode())
            right[i].appendChild(leftImg.cloneNode())
            back[i].appendChild(rightImg.cloneNode())
            left[i].appendChild(leftImg.cloneNode())
          }
        }
        break
      case this.moves[1]:
        for (let i = 0; i < 9; i++) {
          if (i < 3) {
            front[i].appendChild(rightImg.cloneNode())
            right[i].appendChild(rightImg.cloneNode())
            back[i].appendChild(leftImg.cloneNode())
            left[i].appendChild(rightImg.cloneNode())
          }
        }
        break
      case this.moves[2]:
        for (let i = 0; i < 9; i++) {
          if (!(i % 3)) {
            front[i].appendChild(downImg.cloneNode())
            up[i].appendChild(downImg.cloneNode())
            back[i].appendChild(upImg.cloneNode())
            down[i].appendChild(downImg.cloneNode())
          }
        }
        break
      case this.moves[3]:
        for (let i = 0; i < 9; i++) {
          if (!(i % 3)) {
            front[i].appendChild(upImg.cloneNode())
            up[i].appendChild(upImg.cloneNode())
            back[i].appendChild(downImg.cloneNode())
            down[i].appendChild(upImg.cloneNode())
          }
        }
        break
      case this.moves[4]:
        for (let i = 0; i < 9; i++) {
          if (i > 5) {
            up[i].appendChild(rightImg.cloneNode())
          }
          if (!(i % 3)) {
            right[i].appendChild(downImg.cloneNode())
          }
          if (i % 3 === 2) {
            left[i].appendChild(upImg.cloneNode())
          }
          if (i < 3) {
            down[i].appendChild(leftImg.cloneNode())
          }
        }
        break
      case this.moves[5]:
        for (let i = 0; i < 9; i++) {
          if (i > 5) {
            up[i].appendChild(leftImg.cloneNode())
          }
          if (!(i % 3)) {
            right[i].appendChild(upImg.cloneNode())
          }
          if (i % 3 === 2) {
            left[i].appendChild(downImg.cloneNode())
          }
          if (i < 3) {
            down[i].appendChild(rightImg.cloneNode())
          }
        }
        break
      case this.moves[6]:
        for (let i = 0; i < 9; i++) {
          if (i % 3 === 2) {
            front[i].appendChild(upImg.cloneNode())
            up[i].appendChild(upImg.cloneNode())
            back[i].appendChild(downImg.cloneNode())
            down[i].appendChild(upImg.cloneNode())
          }
        }
        break
      case this.moves[7]:
        for (let i = 0; i < 9; i++) {
          if (i % 3 === 2) {
            front[i].appendChild(downImg.cloneNode())
            up[i].appendChild(downImg.cloneNode())
            back[i].appendChild(upImg.cloneNode())
            down[i].appendChild(downImg.cloneNode())
          }
        }
        break
      case this.moves[8]:
        for (let i = 0; i < 9; i++) {
          if (i < 3) {
            up[i].appendChild(leftImg.cloneNode())
          }
          if (i % 3 === 2) {
            right[i].appendChild(upImg.cloneNode())
          }
          if (!(i % 3)) {
            left[i].appendChild(downImg.cloneNode())
          }
          if (i > 5) {
            down[i].appendChild(rightImg.cloneNode())
          }
        }
        break
      case this.moves[9]:
        for (let i = 0; i < 9; i++) {
          if (i < 3) {
            up[i].appendChild(rightImg.cloneNode())
          }
          if (i % 3 === 2) {
            right[i].appendChild(downImg.cloneNode())
          }
          if (!(i % 3)) {
            left[i].appendChild(upImg.cloneNode())
          }
          if (i > 5) {
            down[i].appendChild(leftImg.cloneNode())
          }
        }
        break
      case this.moves[10]:
        for (let i = 0; i < 9; i++) {
          if (i > 5) {
            front[i].appendChild(rightImg.cloneNode())
            right[i].appendChild(rightImg.cloneNode())
            back[i].appendChild(leftImg.cloneNode())
            left[i].appendChild(rightImg.cloneNode())
          }
        }
        break
      case this.moves[11]:
        for (let i = 0; i < 9; i++) {
          if (i > 5) {
            front[i].appendChild(leftImg.cloneNode())
            right[i].appendChild(leftImg.cloneNode())
            back[i].appendChild(rightImg.cloneNode())
            left[i].appendChild(leftImg.cloneNode())
          }
        }
        break
    }
  }

  // Used for stroedStates.
  // Returns a list of moves that runs through all possible scrambles
  controledScramble (moveCount, place) {
    let moves = ''
    for (let i = 0; i < moveCount; i++) {
      let int
      int = Math.floor(place / 12 ** i) % 12
      moves += this.moves[int]
      if (i !== moveCount - 1) {
        moves += ', '
      }
    }
    // let finalMoves = '';
    // for (let i = 0; i < moves.length - 2; i++) {
    //     finalMoves += moves[i];
    // }
    return moves
  }
}
