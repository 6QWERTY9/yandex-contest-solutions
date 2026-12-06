const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


/**
    * Функция для создания графа по линиям
    * @param {number} m - количество линий
    * @param {number[][]} edges - список станций
    * @param {number} start - стартовая точка
    * @param {number} end - конечная точка
    * 
    * @returns {{startLines: number[], targetLines: number[], graph: number[][]}}
*/
const buildGraph = (m, edges, start, end) => {
    const graph = Array.from({length: m}, () => []); 
    const startLines = [];
    const targetLines = [];

    for (let i = 0; i < m; i++) {
        const currentSet = new Set(edges[i]);

        if (currentSet.has(start)) { // Проверяем, есть ли в currentSet станция start:
            startLines.push(i); // Если есть, то записываем номер линии i в startLines
        }

        if (currentSet.has(end)) { // Проверяем, есть ли в currentSet станция end:
            targetLines.push(i); // Если есть, то записываем номер линии i в targetLines
        }

        // Запускаем вложенный цикл для заполнения связи:
        for (let j = i + 1; j < m; j++) {
            const nextSet = new Set(edges[j]);

            // Запускаем цикл по станциям из currentSet
            for (const station of currentSet) {
                if (nextSet.has(station)) { // Если хотя бы одна станция из currentSet содержится в nextSet:

                    // Добавляем прямую связь и обратную связь
                    graph[i].push(j);
                    graph[j].push(i);

                    // Выходим из цикла, так как одной общей станции достаточно для пересадки
                    break;
                }
            }
        }
    }

    return {startLines, targetLines, graph}
}

/**
    * функция ищет минимальное кол-во пересадок
    * @param {number[][]} graph - граф по линиям
    * @param {number[]} startLines - список стартовых линий
    * @param {number[]} targetLines - список конечных линий
    * 
    * @returns {number}
*/
const findMinTransfers = (graph, startLines, targetLines) => {
    const queue = []; // очередь
    let head = 0; // указатель 
    const dist = new Array(graph.length).fill(-1); // расстояния

    const targetSet = new Set(targetLines); //  множество для мгновенной проверки финиша


    // Проверка на возможность пересадки
    if (startLines.length === 0 || targetSet.size === 0) return -1;


    // Инициализация стартовых линий
    for (const line of startLines) {
        // для каждой стартовой линии устанавливаем расстояние и добавляем ее в очередь
        dist[line] = 0;
        queue.push(line);
    }

    while (head < queue.length) {
        const curr = queue[head]; // Достаем текущую линию 
        head++; 

        // Точка выхода:
        if (targetSet.has(curr)) return dist[curr];

        

        // Достаем соседей
        const neighbors = graph[curr] || [];

        // Перебор соседей:
        for (let i = 0; i < neighbors.length; i++) {
            const neighbor = neighbors[i]; 

            // Если тут мы еще не были
            if (dist[neighbor] === -1) {
                dist[neighbor] = dist[curr] + 1; // отмечаем расстояние
                queue.push(neighbor); // добавляем neighbor в queue
            }
        }
    }

    // Если цикл завершился, но так и не нашел нужную линию:
    return -1;
}

let n = null;
let m = null;

const edges = [];

let start = null;
let end = null;

rl.on('line', (input) => {
    const line = input.trim();

    if (line === '') return;

    if (n === null) {
        n = +line;
        return;
    }

    if (m === null) {
        m = +line;
        return;
    }

    if (edges.length < m) {
        edges.push(line.split(/\s+/).map(Number).slice(1));
        return;
    }

    [start, end] = line.split(/\s+/).map(Number);
    /*
    Пример ввода и вывода числа n, где -10^9 < n < 10^9:
    const n = parseInt(input);
    console.log(n);
    */
});

rl.on('close', () => {
    const {startLines, targetLines, graph} = buildGraph(m, edges, start, end);

    const res = findMinTransfers(graph, startLines, targetLines);

    console.log(res);
})