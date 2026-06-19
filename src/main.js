import { Stack, Queue } from './DataStructures.js';
import { Visualizer } from './Visualizer.js';
import { UIController } from './UIController.js';

const ui = new UIController();
const visualizer = new Visualizer('visualizer-container');

let currentStructureType = 'stack';
let stack = new Stack();
let queue = new Queue();
let elementCounter = 0; // unique ID generator

const selectStructure = document.getElementById('data-structure');
const inputVal = document.getElementById('input-value');
const btnAdd = document.getElementById('btn-add');
const btnRemove = document.getElementById('btn-remove');
const title = document.getElementById('visualizer-title');
const speedSlider = document.getElementById('speed-slider');

function updateSpeed() {
    // slider 1 (fast) to 100 (slow) -> mapping to ms
    const val = parseInt(speedSlider.value);
    const speedMs = 100 + (val * 10); 
    visualizer.setSpeed(speedMs);
}
speedSlider.addEventListener('input', updateSpeed);
updateSpeed();

selectStructure.addEventListener('change', (e) => {
    currentStructureType = e.target.value;
    visualizer.clear();
    stack = new Stack();
    queue = new Queue();
    elementCounter = 0;
    
    if (currentStructureType === 'stack') {
        title.innerText = 'Stack Visualizer (LIFO)';
        visualizer.setLayout('stack');
        ui.updateCode(['// Initialize Stack', 'let stack = new Stack();'], 1);
        btnAdd.innerText = 'Push';
        btnRemove.innerText = 'Pop';
    } else {
        title.innerText = 'Queue Visualizer (FIFO)';
        visualizer.setLayout('queue');
        ui.updateCode(['// Initialize Queue', 'let queue = new Queue();'], 1);
        btnAdd.innerText = 'Enqueue';
        btnRemove.innerText = 'Dequeue';
    }
    ui.setStatus('Data structure reset.');
});

// Initialization Code
ui.updateCode(['// Initialize Stack', 'let stack = new Stack();'], 1);
title.innerText = 'Stack Visualizer (LIFO)';

// Operations
btnAdd.addEventListener('click', async () => {
    const val = inputVal.value.trim();
    if (!val) {
        ui.setStatus('Harap masukkan nilai terlebih dahulu!', true);
        return;
    }

    const id = elementCounter++;
    btnAdd.disabled = true;
    btnRemove.disabled = true;

    if (currentStructureType === 'stack') {
        const code = [
            `function push(value) {`,
            `    stack.push(value);`,
            `}`
        ];
        ui.updateCode(code, 0);
        ui.setStatus(`Persiapan Push nilai: ${val}`);
        await ui.waitNextStep();

        stack.push({ id, val });
        ui.updateCode(code, 1);
        ui.setStatus(`Menjalankan push pada struktur data.`);
        await ui.waitNextStep();
        
        ui.setStatus(`Memvisualisasikan penambahan data ke Stack.`);
        await visualizer.pushStack(val, id);
    } else {
        const code = [
            `function enqueue(value) {`,
            `    queue.push(value);`,
            `}`
        ];
        ui.updateCode(code, 0);
        ui.setStatus(`Persiapan Enqueue nilai: ${val}`);
        await ui.waitNextStep();

        queue.enqueue({ id, val });
        ui.updateCode(code, 1);
        ui.setStatus(`Menjalankan enqueue pada struktur data.`);
        await ui.waitNextStep();
        
        ui.setStatus(`Memvisualisasikan penambahan data ke antrean.`);
        await visualizer.enqueue(val, id);
    }

    ui.setStatus(`Operasi selesai. Nilai ${val} ditambahkan.`);
    inputVal.value = '';
    btnAdd.disabled = false;
    btnRemove.disabled = false;
});

btnRemove.addEventListener('click', async () => {
    btnAdd.disabled = true;
    btnRemove.disabled = true;

    if (currentStructureType === 'stack') {
        if (stack.isEmpty()) {
            ui.setStatus('Stack kosong! Tidak bisa melakukan Pop.', true);
            btnAdd.disabled = false;
            btnRemove.disabled = false;
            return;
        }

        const code = [
            `function pop() {`,
            `    if (stack.length === 0) return null;`,
            `    return stack.pop();`,
            `}`
        ];
        ui.updateCode(code, 0);
        ui.setStatus(`Memulai operasi Pop.`);
        await ui.waitNextStep();

        ui.updateCode(code, 1);
        ui.setStatus(`Pengecekan apakah stack kosong... Tidak kosong.`);
        await ui.waitNextStep();

        const item = stack.pop();
        ui.updateCode(code, 2);
        ui.setStatus(`Menghapus elemen terakhir: ${item.val}`);
        await ui.waitNextStep();

        await visualizer.popStack(item.id);
        ui.setStatus(`Operasi Pop selesai. Nilai ${item.val} dihapus.`);

    } else {
        if (queue.isEmpty()) {
            ui.setStatus('Queue kosong! Tidak bisa melakukan Dequeue.', true);
            btnAdd.disabled = false;
            btnRemove.disabled = false;
            return;
        }

        const code = [
            `function dequeue() {`,
            `    if (queue.length === 0) return null;`,
            `    return queue.shift();`,
            `}`
        ];
        ui.updateCode(code, 0);
        ui.setStatus(`Memulai operasi Dequeue.`);
        await ui.waitNextStep();

        ui.updateCode(code, 1);
        ui.setStatus(`Pengecekan apakah queue kosong... Tidak kosong.`);
        await ui.waitNextStep();

        const item = queue.dequeue();
        ui.updateCode(code, 2);
        ui.setStatus(`Menghapus elemen pertama: ${item.val}`);
        await ui.waitNextStep();

        await visualizer.dequeue(item.id);
        ui.setStatus(`Operasi Dequeue selesai. Nilai ${item.val} dihapus.`);
    }

    btnAdd.disabled = false;
    btnRemove.disabled = false;
});
