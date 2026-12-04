const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const graphBuilder = (n, edges) => {
    const graph = Array.from({length: n + 1}, () => []);

    for (let i = 0; i < edges.length; i++) {
        const [from, to] = edges[i].split(/\s+/);

        graph[+from].push(+to);
        graph[+to].push(+from);
    }

    return graph;
}

const findShortestDeadEndPath = (n, graph) => {
    const queue = [];
    let head = 0;
    const dist = new Array(n + 1).fill(-1);
    const parents = new Array(n + 1).fill(-1);
    let minPath = Infinity;

    for (let i = 1; i <= n; i++) {
        if (graph[i].length === 1) {
            queue.push(i);
            dist[i] = 0;
        }
    }

    while (head < queue.length) {
        const curr = queue[head];
        head++;

        const neighbors = graph[curr] || [];

        for (let i = 0; i < neighbors.length; i++) {
            const neighbor = neighbors[i];

            if (dist[neighbor] === -1) {
                dist[neighbor] = dist[curr] + 1;
                parents[neighbor] = curr;
                queue.push(neighbor);
            } else if (dist[neighbor] !== -1 && neighbor !== parents[curr]) {
                minPath = Math.min(minPath, dist[curr] + dist[neighbor] + 1);
            }
        }
    }

    return minPath
}

let n = null;

const edges = [];

rl.on('line', (input) => {
    const line = input.trim();

    if (line === '') return;

    if (n === null) {
        n = +line;
        return;
    }

    edges.push(line)
    /*
    Пример ввода и вывода числа n, где -10^9 < n < 10^9:
    const n = parseInt(input);
    console.log(n);
    */
});

rl.on('close', () => {
    const graph = graphBuilder(n, edges);
    const result = findShortestDeadEndPath(n, graph);
    console.log(result)
})