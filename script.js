class SortingVisualizer {
    constructor() {
        this.array = [];
        this.isSorting = false;
        this.speed = 50;
        this.arraySize = 40;
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = 0;
        
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.initializeElements();
        this.generateArray();
        this.render();
    }

    initializeElements() {
       
        this.generateBtn = document.getElementById('generateBtn');
        this.startBtn = document.getElementById('startBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.arraySizeInput = document.getElementById('arraySize');
        this.speedInput = document.getElementById('speed');
        this.algorithmSelect = document.getElementById('algorithm');
        this.sizeValue = document.getElementById('sizeValue');
        this.speedValue = document.getElementById('speedValue');
        this.comparisonsElement = document.getElementById('comparisons');
        this.swapsElement = document.getElementById('swaps');
        this.timeElement = document.getElementById('time');

        
        this.generateBtn.addEventListener('click', () => this.generateArray());
        this.startBtn.addEventListener('click', () => this.startSorting());
        this.resetBtn.addEventListener('click', () => this.reset());
        
        this.arraySizeInput.addEventListener('input', (e) => {
            this.arraySize = parseInt(e.target.value);
            this.sizeValue.textContent = this.arraySize;
            this.generateArray();
        });

        this.speedInput.addEventListener('input', (e) => {
            this.speed = parseInt(e.target.value);
            this.speedValue.textContent = this.speed;
        });
    }

    generateArray() {
        if (this.isSorting) return;
        
        this.array = Array.from({length: this.arraySize}, 
            () => Math.floor(Math.random() * 350) + 20
        );
        this.resetStats();
        this.render();
    }

    resetStats() {
        this.comparisons = 0;
        this.swaps = 0;
        this.updateStats();
    }

    updateStats() {
        this.comparisonsElement.textContent = this.comparisons;
        this.swapsElement.textContent = this.swaps;
        
        if (this.startTime) {
            const elapsed = Date.now() - this.startTime;
            this.timeElement.textContent = `${elapsed}ms`;
        }
    }

    async startSorting() {
        if (this.isSorting) return;
        
        this.isSorting = true;
        this.startTime = Date.now();
        this.resetStats();
        
        const algorithm = this.algorithmSelect.value;
        
        switch(algorithm) {
            case 'bubbleSort':
                await this.bubbleSort();
                break;
            case 'selectionSort':
                await this.selectionSort();
                break;
            case 'insertionSort':
                await this.insertionSort();
                break;
            case 'quickSort':
                await this.quickSort();
                break;
            case 'mergeSort':
                await this.mergeSort();
                break;
        }
        
        this.isSorting = false;
        this.highlightSortedArray();
    }

    async bubbleSort() {
        let arr = [...this.array];
        const n = arr.length;
        
        for(let i = 0; i < n - 1; i++) {
            for(let j = 0; j < n - i - 1; j++) {
                this.comparisons++;
                
                
                await this.visualizeStep(arr, [j, j + 1], 'comparing');
                
                if(arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    this.swaps++;
                    
                    
                    await this.visualizeStep(arr, [j, j + 1], 'swapping');
                }
                
                this.updateStats();
            }
            
            arr[n - i - 1] = {value: arr[n - i - 1], state: 'sorted'};
        }
        arr[0] = {value: arr[0], state: 'sorted'};
        this.array = arr;
        this.render();
    }

    async selectionSort() {
        let arr = [...this.array];
        const n = arr.length;
        
        for(let i = 0; i < n - 1; i++) {
            let minIdx = i;
            
            for(let j = i + 1; j < n; j++) {
                this.comparisons++;
                
                await this.visualizeStep(arr, [minIdx, j], 'comparing');
                
                if(arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            
            if(minIdx !== i) {
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                this.swaps++;
                await this.visualizeStep(arr, [i, minIdx], 'swapping');
            }
            
            arr[i] = {value: arr[i], state: 'sorted'};
            this.updateStats();
        }
        arr[n - 1] = {value: arr[n - 1], state: 'sorted'};
        this.array = arr;
        this.render();
    }

    async insertionSort() {
        let arr = [...this.array];
        const n = arr.length;
        
        for(let i = 1; i < n; i++) {
            let key = arr[i];
            let j = i - 1;
            
            await this.visualizeStep(arr, [i], 'comparing');
            
            while(j >= 0 && arr[j] > key) {
                this.comparisons++;
                arr[j + 1] = arr[j];
                this.swaps++;
                
                await this.visualizeStep(arr, [j, j + 1], 'swapping');
                j = j - 1;
            }
            arr[j + 1] = key;
            this.updateStats();
        }
        this.array = arr;
        this.highlightSortedArray();
    }

    async quickSort() {
        let arr = [...this.array];
        await this.quickSortHelper(arr, 0, arr.length - 1);
        this.array = arr;
        this.highlightSortedArray();
    }

    async quickSortHelper(arr, low, high) {
        if(low < high) {
            let pi = await this.partition(arr, low, high);
            await this.quickSortHelper(arr, low, pi - 1);
            await this.quickSortHelper(arr, pi + 1, high);
        }
    }

    async partition(arr, low, high) {
        let pivot = arr[high];
        let i = low - 1;
        
        for(let j = low; j < high; j++) {
            this.comparisons++;
            await this.visualizeStep(arr, [j, high], 'comparing');
            
            if(arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                this.swaps++;
                await this.visualizeStep(arr, [i, j], 'swapping');
            }
        }
        
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        this.swaps++;
        await this.visualizeStep(arr, [i + 1, high], 'swapping');
        
        this.updateStats();
        return i + 1;
    }

    async mergeSort() {
        let arr = [...this.array];
        await this.mergeSortHelper(arr, 0, arr.length - 1);
        this.array = arr;
        this.highlightSortedArray();
    }

    async mergeSortHelper(arr, left, right) {
        if(left >= right) return;
        
        const mid = Math.floor((left + right) / 2);
        await this.mergeSortHelper(arr, left, mid);
        await this.mergeSortHelper(arr, mid + 1, right);
        await this.merge(arr, left, mid, right);
    }

    async merge(arr, left, mid, right) {
        let temp = [];
        let i = left, j = mid + 1;
        
        while(i <= mid && j <= right) {
            this.comparisons++;
            await this.visualizeStep(arr, [i, j], 'comparing');
            
            if(arr[i] <= arr[j]) {
                temp.push(arr[i++]);
            } else {
                temp.push(arr[j++]);
                this.swaps++;
            }
        }
        
        while(i <= mid) temp.push(arr[i++]);
        while(j <= right) temp.push(arr[j++]);
        
        for(let k = 0; k < temp.length; k++) {
            arr[left + k] = temp[k];
            await this.visualizeStep(arr, [left + k], 'swapping');
        }
        
        this.updateStats();
    }

    async visualizeStep(array, indices, state) {
        
        const visualizedArray = array.map((item, idx) => {
            if (typeof item === 'object') {
                return indices.includes(idx) ? {value: item.value, state} : item;
            }
            return indices.includes(idx) ? {value: item, state} : item;
        });
        
        this.array = visualizedArray;
        this.render();
        await this.delay();
    }

    highlightSortedArray() {
        const sortedArray = this.array.map(item => {
            const value = typeof item === 'object' ? item.value : item;
            return {value, state: 'sorted'};
        });
        this.array = sortedArray;
        this.render();
    }

    delay() {
        return new Promise(resolve => 
            setTimeout(resolve, 300 - this.speed * 2.9)
        );
    }

    render() {
        const width = this.canvas.width;
        const height = this.canvas.height;
        const barWidth = width / this.array.length;
        
        this.ctx.clearRect(0, 0, width, height);
        
        this.array.forEach((item, index) => {
            const value = typeof item === 'object' ? item.value : item;
            const state = typeof item === 'object' ? item.state : 'default';
            
            const barHeight = (value / 400) * height;
            const x = index * barWidth;
            const y = height - barHeight;
            
            
            let color;
            switch(state) {
                case 'comparing':
                    color = '#e74c3c'; 
                    break;
                case 'swapping':
                    color = '#f39c12'; 
                    break;
                case 'sorted':
                    color = '#2ecc71'; 
                    break;
                default:
                    color = `hsl(${(value / 400) * 240}, 70%, 60%)`; 
            }
            
            this.ctx.fillStyle = color;
            this.ctx.fillRect(x, y, barWidth - 1, barHeight);
            
             
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(x, y, barWidth - 1, barHeight);
        });
    }

    reset() {
        this.isSorting = false;
        this.generateArray();
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new SortingVisualizer();
});