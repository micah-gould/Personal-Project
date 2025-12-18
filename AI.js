let model;
// const moveLength = 3;
let runCount = 0;

// Set up the model
function initialize() {
    let options = {
        inputSize: 54,
        outputSize: 1,
        task: 'classification',
        debug: 'true',
        learningRate: 0.01,
    };
    // for (let i = 0; i < 6; i++) {
    //     for (let j = 0; j <= 8; j++) {
    //         options.inputs.push(rubix.moves[i * 2] + j);
    //     }
    // }
    model = ml5.neuralNetwork(options);
}

// Collect data for the model
// Count is how many times you want to save data for each scramble length
// (currently only solves and unsolved)
function collectData(count) {
    for (let y = 0; y < count; y++) {
        let cube = new Rubix(3);
        let inputs = {};
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j <= 8; j++) {
                inputs[cube.moves[i * 2] + j] = cube.cube[i][Math.floor(j / 3)][j % 3];
            }
        }
        let target = {
            label: 'Solved',
        };
        model.addData(inputs, target);
    }
    for (let y = 0; y < count; y++) {
        let cube = new Rubix(3);
        let moves = cube.scramble(Math.floor(Math.random * 0) + 1);
        cube.rotateFace(moves);

        let inputs = {};
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j <= 8; j++) {
                inputs[cube.moves[i * 2] + j] = cube.cube[i][Math.floor(j / 3)][j % 3];
            }
        }
        let target = {
            label: 'Not solved',
        };
        model.addData(inputs, target);
    }
}

// Train the model
function train() {
    model.normalizeData();
    console.log(model.data);
    console.log('started training');
    let options = {
        epochs: 200,
    };
    model.train(options, whileTraining, finishedTraining);
}

function whileTraining(epoch, loss) {}

// Callback for when the model has finished training
function finishedTraining() {
    console.log('finished training');
    classify();
}

// Create a new cube and randomly choose if it is solved or 1 move has been done
// Classify that cube
function classify() {
    let cube = new Rubix(3);
    let moves = cube.scramble(Math.floor(Math.random() * 2));
    cube.rotateFace(moves);
    let inputs = {};
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j <= 8; j++) {
            inputs[cube.moves[i * 2] + j] = cube.cube[i][Math.floor(j / 3)][j % 3];
        }
    }
    // console.table(inputs);
    console.log(moves);
    model.classify(inputs, gotResults);
    runCount++;
    return `run ${runCount}`;
}

// Classification callback
function gotResults(error, results) {
    if (error) {
        console.error(error);
    } else {
        console.table(results);
    }
}
