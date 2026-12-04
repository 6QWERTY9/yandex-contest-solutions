const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/** Функция для поиска минимального пути между двумя вершинами

    * @param {number} n - длина матрицы
    * @param {number[][]} matrix - матрица смежности
    * @param {number} start - начальная точка
    * @param {number} end - конечная точка
    * 
    * @returns {number[] | number}
*/
const findMinPath = (n, matrix, start, end) => {
    const queue = [];
    let head = 0;
    const dist = new Array(n).fill(-1);
    const parents = new Array(n).fill(-1);

    queue.push(start);
    dist[start] = 0;

    while (head < queue.length) {
        const curr = queue[head];
        head++;

        for (let next = 0; next < n; next++) {
            if (dist[next] === -1 && matrix[curr][next] === 1) {
                dist[next] = dist[curr] + 1;
                parents[next] = curr;
                queue.push(next);
            }
        }
    }

    const lenPath = dist[end];

    if (lenPath === -1 || lenPath === 0) return lenPath;

    const path = [];
    let curr = end;

    while (curr !== -1) {
        path.push(curr + 1);
        curr = parents[curr];
    }

    path.reverse();

    return [lenPath, path]
}

let n = null;
const matrix = [];
let start = -1;
let end = -1;



rl.on('line', (input) => {
    const line = input.trim();

    if (line === '') return;

    if (n === null) {
        n = +line;
        return;
    };

    if (matrix.length < n) {
        matrix.push(line.split(/\s+/).map(Number));
        return;
    }

    if (start === -1) {
        const [s, e] = line.split(/\s+/).map(Number);
        start += s;
        end += e;
        return;
    }
    /*
    Пример ввода и вывода числа n, где -10^9 < n < 10^9:
    const n = parseInt(input);
    console.log(n);
    */

});

rl.on('close', () => {
    const result = findMinPath(n, matrix, start, end);

    if (typeof result === 'number') {
        console.log(result);
    } else {
        console.log(result[0]);
        console.log(result[1].join(' '))
    }
})