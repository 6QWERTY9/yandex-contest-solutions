function solve(n, k, a) {
    const queue = [];
    let head = 0;
    const dist = new Array(n + 1).fill(-1);
    const stones = new Array(n + 1).fill(0);

    stones[0] = 1;
    stones[n] = 1;

    for (let i = 0; i < a.length; i++) {
        stones[a[i]] = 1;
    }

    queue.push(n);
    dist[n] = 0;

    while (head < queue.length) {
        const curr = queue[head];
        head++;

        for (const jump of [1,2]) {
            const prev = curr - jump;

            if (prev >= 0 && stones[prev] === 1 && dist[prev] === -1) {
                dist[prev] = dist[curr] + 1;
                queue.push(prev);
            }
        };
    }

    if (dist[0] === -1) return [-1];

    const result = [dist[0]];

    let current = 0;

    while (current < n) {
        if (current + 1 <= n && stones[current + 1] === 1 && dist[current + 1] === dist[current] - 1) {
            result.push(1);
            current += 1;
        } else {
            result.push(2);
            current += 2;
        }
    }

    return result;
}

module.exports = { solve };