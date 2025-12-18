/* This function takes a string of moves using standard rubix cube notation
and a 3D array of a cube and return the new rotated cube
Rotation functions */

function rotateTopClockwise (cube) {
  let temp = cube[0][0][0]
  cube[0][0][0] = cube[0][2][0]
  cube[0][2][0] = cube[0][2][2]
  cube[0][2][2] = cube[0][0][2]
  cube[0][0][2] = temp

  temp = cube[0][0][1]
  cube[0][0][1] = cube[0][1][0]
  cube[0][1][0] = cube[0][2][1]
  cube[0][2][1] = cube[0][1][2]
  cube[0][1][2] = temp

  temp = cube[1][0]
  cube[1][0] = cube[2][0]
  cube[2][0] = cube[3][0]
  cube[3][0] = cube[4][0]
  cube[4][0] = temp

  // console.log('ran U');
  return cube
}

function rotateTopCounterClockwise (cube) {
  let temp = cube[0][0][2]
  cube[0][0][2] = cube[0][2][2]
  cube[0][2][2] = cube[0][2][0]
  cube[0][2][0] = cube[0][0][0]
  cube[0][0][0] = temp

  temp = cube[0][1][2]
  cube[0][1][2] = cube[0][2][1]
  cube[0][2][1] = cube[0][1][0]
  cube[0][1][0] = cube[0][0][1]
  cube[0][0][1] = temp

  temp = cube[4][0]
  cube[4][0] = cube[3][0]
  cube[3][0] = cube[2][0]
  cube[2][0] = cube[1][0]
  cube[1][0] = temp

  // console.log("ran U'");
  return cube
}

function rotateCubeLeft (cube) {
  let temp = cube[0][0][0]
  cube[0][0][0] = cube[0][2][0]
  cube[0][2][0] = cube[0][2][2]
  cube[0][2][2] = cube[0][0][2]
  cube[0][0][2] = temp

  temp = cube[0][0][1]
  cube[0][0][1] = cube[0][1][0]
  cube[0][1][0] = cube[0][2][1]
  cube[0][2][1] = cube[0][1][2]
  cube[0][1][2] = temp

  temp = cube[5][0][2]
  cube[5][0][2] = cube[5][2][2]
  cube[5][2][2] = cube[5][2][0]
  cube[5][2][0] = cube[5][0][0]
  cube[5][0][0] = temp

  temp = cube[5][1][2]
  cube[5][1][2] = cube[5][2][1]
  cube[5][2][1] = cube[5][1][0]
  cube[5][1][0] = cube[5][0][1]
  cube[5][0][1] = temp

  temp = cube[1]
  cube[1] = cube[2]
  cube[2] = cube[3]
  cube[3] = cube[4]
  cube[4] = temp

  // console.log('rotated left');
}

function rotateBottomClockwise (cube) {
  let temp = cube[5][0][0]
  cube[5][0][0] = cube[5][2][0]
  cube[5][2][0] = cube[5][2][2]
  cube[5][2][2] = cube[5][0][2]
  cube[5][0][2] = temp

  temp = cube[5][0][1]
  cube[5][0][1] = cube[5][1][0]
  cube[5][1][0] = cube[5][2][1]
  cube[5][2][1] = cube[5][1][2]
  cube[5][1][2] = temp

  temp = cube[4][2]
  cube[4][2] = cube[3][2]
  cube[3][2] = cube[2][2]
  cube[2][2] = cube[1][2]
  cube[1][2] = temp

  // console.log('ran D');
  return cube
}

function rotateBottomCounterClockwise (cube) {
  let temp = cube[5][0][2]
  cube[5][0][2] = cube[5][2][2]
  cube[5][2][2] = cube[5][2][0]
  cube[5][2][0] = cube[5][0][0]
  cube[5][0][0] = temp

  temp = cube[5][1][2]
  cube[5][1][2] = cube[5][2][1]
  cube[5][2][1] = cube[5][1][0]
  cube[5][1][0] = cube[5][0][1]
  cube[5][0][1] = temp

  temp = cube[1][2]
  cube[1][2] = cube[2][2]
  cube[2][2] = cube[3][2]
  cube[3][2] = cube[4][2]
  cube[4][2] = temp

  // console.log("ran D'");
  return cube
}

function rotateCubeRight (cube) {
  let temp = cube[0][0][2]
  cube[0][0][2] = cube[0][2][2]
  cube[0][2][2] = cube[0][2][0]
  cube[0][2][0] = cube[0][0][0]
  cube[0][0][0] = temp

  temp = cube[0][1][2]
  cube[0][1][2] = cube[0][2][1]
  cube[0][2][1] = cube[0][1][0]
  cube[0][1][0] = cube[0][0][1]
  cube[0][0][1] = temp

  temp = cube[5][0][0]
  cube[5][0][0] = cube[5][2][0]
  cube[5][2][0] = cube[5][2][2]
  cube[5][2][2] = cube[5][0][2]
  cube[5][0][2] = temp

  temp = cube[5][0][1]
  cube[5][0][1] = cube[5][1][0]
  cube[5][1][0] = cube[5][2][1]
  cube[5][2][1] = cube[5][1][2]
  cube[5][1][2] = temp

  temp = cube[1]
  cube[1] = cube[4]
  cube[4] = cube[3]
  cube[3] = cube[2]
  cube[2] = temp

  // console.log('rotated right');
}

function rotateRightClockwise (cube) {
  let temp = cube[3][0][0]
  cube[3][0][0] = cube[3][2][0]
  cube[3][2][0] = cube[3][2][2]
  cube[3][2][2] = cube[3][0][2]
  cube[3][0][2] = temp

  temp = cube[3][0][1]
  cube[3][0][1] = cube[3][1][0]
  cube[3][1][0] = cube[3][2][1]
  cube[3][2][1] = cube[3][1][2]
  cube[3][1][2] = temp

  temp = cube[2].slice().map((i) => i.slice())
  cube[2][0][2] = cube[5][0][2]
  cube[2][1][2] = cube[5][1][2]
  cube[2][2][2] = cube[5][2][2]
  cube[5][0][2] = cube[4][2][0]
  cube[5][1][2] = cube[4][1][0]
  cube[5][2][2] = cube[4][0][0]
  cube[4][2][0] = cube[0][0][2]
  cube[4][1][0] = cube[0][1][2]
  cube[4][0][0] = cube[0][2][2]
  cube[0][0][2] = temp[0][2]
  cube[0][1][2] = temp[1][2]
  cube[0][2][2] = temp[2][2]

  // console.log('ran R');
  return cube
}

function rotateRightCounterClockwise (cube) {
  let temp = cube[3][0][2]
  cube[3][0][2] = cube[3][2][2]
  cube[3][2][2] = cube[3][2][0]
  cube[3][2][0] = cube[3][0][0]
  cube[3][0][0] = temp

  temp = cube[3][1][2]
  cube[3][1][2] = cube[3][2][1]
  cube[3][2][1] = cube[3][1][0]
  cube[3][1][0] = cube[3][0][1]
  cube[3][0][1] = temp

  temp = cube[0].slice().map((i) => i.slice())
  cube[0][0][2] = cube[4][2][0]
  cube[0][1][2] = cube[4][1][0]
  cube[0][2][2] = cube[4][0][0]
  cube[4][2][0] = cube[5][0][2]
  cube[4][1][0] = cube[5][1][2]
  cube[4][0][0] = cube[5][2][2]
  cube[5][0][2] = cube[2][0][2]
  cube[5][1][2] = cube[2][1][2]
  cube[5][2][2] = cube[2][2][2]
  cube[2][0][2] = temp[0][2]
  cube[2][1][2] = temp[1][2]
  cube[2][2][2] = temp[2][2]

  // console.log("ran R'");
  return cube
}

function rotateCubeUp (cube) {
  let temp = cube[3][0][0]
  cube[3][0][0] = cube[3][2][0]
  cube[3][2][0] = cube[3][2][2]
  cube[3][2][2] = cube[3][0][2]
  cube[3][0][2] = temp

  temp = cube[3][0][1]
  cube[3][0][1] = cube[3][1][0]
  cube[3][1][0] = cube[3][2][1]
  cube[3][2][1] = cube[3][1][2]
  cube[3][1][2] = temp

  temp = cube[1][0][2]
  cube[1][0][2] = cube[1][2][2]
  cube[1][2][2] = cube[1][2][0]
  cube[1][2][0] = cube[1][0][0]
  cube[1][0][0] = temp

  temp = cube[1][1][2]
  cube[1][1][2] = cube[1][2][1]
  cube[1][2][1] = cube[1][1][0]
  cube[1][1][0] = cube[1][0][1]
  cube[1][0][1] = temp

  temp = cube[0].slice().map((i) => i.slice())
  cube[0] = cube[2].slice().map((i) => i.slice())
  cube[2] = cube[5].slice().map((i) => i.slice())
  cube[5][0] = cube[4][2].slice()
  cube[5][1] = cube[4][1].slice()
  cube[5][2] = cube[4][0].slice()
  cube[4][0] = temp[2].slice()
  cube[4][1] = temp[1].slice()
  cube[4][2] = temp[0].slice()

  return cube
}

function rotateLeftClockwise (cube) {
  let temp = cube[1][0][0]
  cube[1][0][0] = cube[1][2][0]
  cube[1][2][0] = cube[1][2][2]
  cube[1][2][2] = cube[1][0][2]
  cube[1][0][2] = temp

  temp = cube[1][0][1]
  cube[1][0][1] = cube[1][1][0]
  cube[1][1][0] = cube[1][2][1]
  cube[1][2][1] = cube[1][1][2]
  cube[1][1][2] = temp

  temp = cube[0].slice().map((i) => i.slice())
  cube[0][0][0] = cube[4][2][2]
  cube[0][1][0] = cube[4][1][2]
  cube[0][2][0] = cube[4][0][2]
  cube[4][2][2] = cube[5][0][0]
  cube[4][1][2] = cube[5][1][0]
  cube[4][0][2] = cube[5][2][0]
  cube[5][0][0] = cube[2][0][0]
  cube[5][1][0] = cube[2][1][0]
  cube[5][2][0] = cube[2][2][0]
  cube[2][0][0] = temp[0][0]
  cube[2][1][0] = temp[1][0]
  cube[2][2][0] = temp[2][0]

  // console.log('ran L');
  return cube
}

function rotateLeftCounterClockwise (cube) {
  let temp = cube[1][0][2]
  cube[1][0][2] = cube[1][2][2]
  cube[1][2][2] = cube[1][2][0]
  cube[1][2][0] = cube[1][0][0]
  cube[1][0][0] = temp

  temp = cube[1][1][2]
  cube[1][1][2] = cube[1][2][1]
  cube[1][2][1] = cube[1][1][0]
  cube[1][1][0] = cube[1][0][1]
  cube[1][0][1] = temp

  temp = cube[2].slice().map((i) => i.slice())
  cube[2][0][0] = cube[5][0][0]
  cube[2][1][0] = cube[5][1][0]
  cube[2][2][0] = cube[5][2][0]
  cube[5][0][0] = cube[4][2][2]
  cube[5][1][0] = cube[4][1][2]
  cube[5][2][0] = cube[4][0][2]
  cube[4][2][2] = cube[0][0][0]
  cube[4][1][2] = cube[0][1][0]
  cube[4][0][2] = cube[0][2][0]
  cube[0][0][0] = temp[0][0]
  cube[0][1][0] = temp[1][0]
  cube[0][2][0] = temp[2][0]

  // console.log("ran L'");
  return cube
}

function rotateCubeDown (cube) {
  let temp = cube[3][0][2]
  cube[3][0][2] = cube[3][2][2]
  cube[3][2][2] = cube[3][2][0]
  cube[3][2][0] = cube[3][0][0]
  cube[3][0][0] = temp

  temp = cube[3][1][2]
  cube[3][1][2] = cube[3][2][1]
  cube[3][2][1] = cube[3][1][0]
  cube[3][1][0] = cube[3][0][1]
  cube[3][0][1] = temp

  temp = cube[1][0][0]
  cube[1][0][0] = cube[1][2][0]
  cube[1][2][0] = cube[1][2][2]
  cube[1][2][2] = cube[1][0][2]
  cube[1][0][2] = temp

  temp = cube[1][0][1]
  cube[1][0][1] = cube[1][1][0]
  cube[1][1][0] = cube[1][2][1]
  cube[1][2][1] = cube[1][1][2]
  cube[1][1][2] = temp

  temp = cube[4].slice().map((i) => i.slice())
  cube[4][0] = cube[5][2].slice()
  cube[4][1] = cube[5][1].slice()
  cube[4][2] = cube[5][0].slice()
  cube[5] = cube[2].slice().map((i) => i.slice())
  cube[2] = cube[0].slice().map((i) => i.slice())
  cube[0][0] = temp[2].slice()
  cube[0][1] = temp[1].slice()
  cube[0][2] = temp[0].slice()

  return cube
}

function rotateFrontClockwise (cube) {
  let temp = cube[2][0][0]
  cube[2][0][0] = cube[2][2][0]
  cube[2][2][0] = cube[2][2][2]
  cube[2][2][2] = cube[2][0][2]
  cube[2][0][2] = temp

  temp = cube[2][0][1]
  cube[2][0][1] = cube[2][1][0]
  cube[2][1][0] = cube[2][2][1]
  cube[2][2][1] = cube[2][1][2]
  cube[2][1][2] = temp

  const temp0 = cube[0][2][0]
  const temp1 = cube[0][2][1]
  const temp2 = cube[0][2][2]
  cube[0][2][0] = cube[1][2][2]
  cube[0][2][1] = cube[1][1][2]
  cube[0][2][2] = cube[1][0][2]
  cube[1][2][2] = cube[5][0][2]
  cube[1][1][2] = cube[5][0][1]
  cube[1][0][2] = cube[5][0][0]
  cube[5][0][2] = cube[3][0][0]
  cube[5][0][1] = cube[3][1][0]
  cube[5][0][0] = cube[3][2][0]
  cube[3][0][0] = temp0
  cube[3][1][0] = temp1
  cube[3][2][0] = temp2

  // console.log('ran F');
  return cube
}

function rotateFrontCounterClockwise (cube) {
  let temp = cube[2][0][2]
  cube[2][0][2] = cube[2][2][2]
  cube[2][2][2] = cube[2][2][0]
  cube[2][2][0] = cube[2][0][0]
  cube[2][0][0] = temp

  temp = cube[2][1][2]
  cube[2][1][2] = cube[2][2][1]
  cube[2][2][1] = cube[2][1][0]
  cube[2][1][0] = cube[2][0][1]
  cube[2][0][1] = temp

  const temp0 = cube[3][0][0]
  const temp1 = cube[3][1][0]
  const temp2 = cube[3][2][0]
  cube[3][0][0] = cube[5][0][2]
  cube[3][1][0] = cube[5][0][1]
  cube[3][2][0] = cube[5][0][0]
  cube[5][0][2] = cube[1][2][2]
  cube[5][0][1] = cube[1][1][2]
  cube[5][0][0] = cube[1][0][2]
  cube[1][2][2] = cube[0][2][0]
  cube[1][1][2] = cube[0][2][1]
  cube[1][0][2] = cube[0][2][2]
  cube[0][2][0] = temp0
  cube[0][2][1] = temp1
  cube[0][2][2] = temp2

  // console.log("ran F'");
  return cube
}

function rotateBackClockwise (cube) {
  let temp = cube[4][0][0]
  cube[4][0][0] = cube[4][2][0]
  cube[4][2][0] = cube[4][2][2]
  cube[4][2][2] = cube[4][0][2]
  cube[4][0][2] = temp

  temp = cube[4][0][1]
  cube[4][0][1] = cube[4][1][0]
  cube[4][1][0] = cube[4][2][1]
  cube[4][2][1] = cube[4][1][2]
  cube[4][1][2] = temp

  const temp0 = cube[3][0][2]
  const temp1 = cube[3][1][2]
  const temp2 = cube[3][2][2]
  cube[3][0][2] = cube[5][2][2]
  cube[3][1][2] = cube[5][2][1]
  cube[3][2][2] = cube[5][2][0]
  cube[5][2][2] = cube[1][2][0]
  cube[5][2][1] = cube[1][1][0]
  cube[5][2][0] = cube[1][0][0]
  cube[1][2][0] = cube[0][0][0]
  cube[1][1][0] = cube[0][0][1]
  cube[1][0][0] = cube[0][0][2]
  cube[0][0][0] = temp0
  cube[0][0][1] = temp1
  cube[0][0][2] = temp2

  // console.log('ran B');
  return cube
}

function rotateBackCounterClockwise (cube) {
  let temp = cube[4][0][2]
  cube[4][0][2] = cube[4][2][2]
  cube[4][2][2] = cube[4][2][0]
  cube[4][2][0] = cube[4][0][0]
  cube[4][0][0] = temp

  temp = cube[4][1][2]
  cube[4][1][2] = cube[4][2][1]
  cube[4][2][1] = cube[4][1][0]
  cube[4][1][0] = cube[4][0][1]
  cube[4][0][1] = temp

  const temp0 = cube[0][0][0]
  const temp1 = cube[0][0][1]
  const temp2 = cube[0][0][2]
  cube[0][0][0] = cube[1][2][0]
  cube[0][0][1] = cube[1][1][0]
  cube[0][0][2] = cube[1][0][0]
  cube[1][2][0] = cube[5][2][2]
  cube[1][1][0] = cube[5][2][1]
  cube[1][0][0] = cube[5][2][0]
  cube[5][2][2] = cube[3][0][2]
  cube[5][2][1] = cube[3][1][2]
  cube[5][2][0] = cube[3][2][2]
  cube[3][0][2] = temp0
  cube[3][1][2] = temp1
  cube[3][2][2] = temp2

  // console.log("ran B'");
  return cube
}
