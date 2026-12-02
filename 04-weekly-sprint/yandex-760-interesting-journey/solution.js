const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


/** вспомогательная функция для создания матрицы расстояний
    * @param {number} n - длина матрицы 
    * @param {number} k - максимальное расстояние без дозаправки
    * @param {string[]} cityCoords - массив в формате ["0 0", "0 1"]
    * 
    * @returns {number[][]}
*/
const buildDistanceMatrix = (n, k, cityCoords) => {

    // матрица расстояний
    const matrix = Array.from({length: n}, () => new Array(n).fill(-1));

    for (let i = 0; i < n; i++) {

        // координаты первого города
        const city1 = cityCoords[i].split(/\s+/);

        for (let j = i + 1; j < n; j++) {
            // координаты второго города
            const city2 = cityCoords[j].split(/\s+/);

            // вычисление манхэттенского расстояния |x_1 - x_2 | + |y_1 - y_2|
            const dist = (Math.abs(+city1[0] - +city2[0]) + (Math.abs(+city1[1] - +city2[1])));

            if (dist <= k) { // Если расстояние меньше или равна k до добавляем это растояния в нашу матрицу
                matrix[i][j] = dist;
                matrix[j][i] = dist;
            }
        }
    }

    return matrix;
}


/** поиск в ширину для поиска минимального количества дорог
    * @param {number} n - длина матрицы 
    * @param {number[][]} matrix - матрица расстояний 
    * @param {number} start - номер начального города 
    * @param {number} end - номер города в который нам надо добраться 
*/
const findMinRoads = (n, matrix, start, end) => {
    const queue = [];
    let head = 0;
    const dist = new Array(n).fill(-1);

    queue.push(start);
    dist[start] = 0;

    while (head < queue.length) {
        const curr = queue[head];
        head++;

        for (let next = 0; next < n; next++) {
            if (matrix[curr][next] !== -1 && dist[next] === -1) {
                dist[next] = dist[curr] + 1;
                queue.push(next)
            }
        }
    }

    return dist[end]
}

let n = null;
const cityCoords = [];
let k = null;
let start = -1;
let end = -1;


rl.on('line', (input) => {
    const line = input.trim();
    if (line === '') return;

    if (n === null) {
        n = +line;
        return
    }

    if (cityCoords.length < n) {
        cityCoords.push(line);
        return;
    }

    if (k === null) {
        k = +line;
        return;
    }

    if (start === -1 && end === -1) {
        const coords = line.split(/\s+/).map(Number);
        start += coords[0];
        end += coords[1];
    }
    /*
    Пример ввода и вывода числа n, где -10^9 < n < 10^9:
    const n = parseInt(input);
    console.log(n);
    */
});

rl.on('close', () => {
    const distMatrix = buildDistanceMatrix(n, k, cityCoords)

    const result = findMinRoads(n, distMatrix, start, end);

    console.log(result)
})