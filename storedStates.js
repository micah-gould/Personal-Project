const storedStates = {}
const MAX_LENGTH = 5

function storeStates (length) {
  if (length > MAX_LENGTH) {
    length = MAX_LENGTH
  }
  const cube = new Rubix(3)
  const val = cube.cube
  let str = ''
  for (let x = 0; x < val.length; x++) {
    for (let y = 0; y < val[x].length; y++) {
      for (let z = 0; z < val[x][y].length; z++) {
        str += val[x][y][z] + ','
      }
    }
  }
  storedStates[str] = 'base'
  for (let i = 1; i <= length; i++) {
    for (let j = 0; j < 12 ** i; j++) {
      const cube = new Rubix(3)
      const moves = cube.controledScramble(i, j)
      cube.rotateFace(moves)
      const val = cube.cube
      let str = ''
      for (let x = 0; x < val.length; x++) {
        for (let y = 0; y < val[x].length; y++) {
          for (let z = 0; z < val[x][y].length; z++) {
            str += val[x][y][z] + ','
          }
        }
      }
      if (isNotStored(str)) {
        storedStates[str] = moves
      }
    }
  }
  // console.table(storedStates);
  console.log(Object.keys(storedStates).length)
}

function isNotStored (state) {
  return storedStates[state] === undefined
}

function isStored (state) {
  return storedStates[state] !== undefined
}

function areMovesStored (moves) {
  return Object.values(storedStates).indexOf(moves) > -1
}

function getMoves (state) {
  return storedStates[state]
}
