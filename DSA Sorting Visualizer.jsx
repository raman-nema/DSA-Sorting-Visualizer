import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw, Moon, Sun, Settings } from 'lucide-react';

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubbleSort');
  const [speed, setSpeed] = useState(100);
  const [arraySize, setArraySize] = useState(50);
  const [darkMode, setDarkMode] = useState(false);
  const [comparingIndices, setComparingIndices] = useState([]);
  const [swappingIndices, setSwappingIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([]);
  const [mode, setMode] = useState('continuous');
  
  // Use ref to track if animation should continue
  const animationRef = useRef(null);
  const isPlayingRef = useRef(false);

  // Generate random array
  const generateRandomArray = useCallback(() => {
    const newArray = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 300) + 10
    );
    setArray(newArray);
    setComparingIndices([]);
    setSwappingIndices([]);
    setSortedIndices([]);
    setSteps([]);
    setCurrentStep(0);
    setIsPlaying(false);
    isPlayingRef.current = false;
  }, [arraySize]);

  // Initialize array on mount and when arraySize changes
  useEffect(() => {
    generateRandomArray();
  }, [generateRandomArray]);

  // Update playing ref when state changes
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Sleep function for animation delays
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Sorting Algorithms
  const bubbleSort = (arr) => {
    const steps = [];
    const n = arr.length;
    let tempArr = [...arr];
    
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({
          array: [...tempArr],
          comparing: [j, j + 1],
          swapping: [],
          sorted: Array.from({ length: i }, (_, idx) => n - 1 - idx)
        });
        
        if (tempArr[j] > tempArr[j + 1]) {
          [tempArr[j], tempArr[j + 1]] = [tempArr[j + 1], tempArr[j]];
          steps.push({
            array: [...tempArr],
            comparing: [],
            swapping: [j, j + 1],
            sorted: Array.from({ length: i }, (_, idx) => n - 1 - idx)
          });
        }
      }
    }
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx)
    });
    
    return steps;
  };

  const selectionSort = (arr) => {
    const steps = [];
    const n = arr.length;
    let tempArr = [...arr];
    
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      
      for (let j = i + 1; j < n; j++) {
        steps.push({
          array: [...tempArr],
          comparing: [minIdx, j],
          swapping: [],
          sorted: Array.from({ length: i }, (_, idx) => idx)
        });
        
        if (tempArr[j] < tempArr[minIdx]) {
          minIdx = j;
        }
      }
      
      if (minIdx !== i) {
        [tempArr[i], tempArr[minIdx]] = [tempArr[minIdx], tempArr[i]];
        steps.push({
          array: [...tempArr],
          comparing: [],
          swapping: [i, minIdx],
          sorted: Array.from({ length: i }, (_, idx) => idx)
        });
      }
    }
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx)
    });
    
    return steps;
  };

  const insertionSort = (arr) => {
    const steps = [];
    const n = arr.length;
    let tempArr = [...arr];
    
    for (let i = 1; i < n; i++) {
      let key = tempArr[i];
      let j = i - 1;
      
      steps.push({
        array: [...tempArr],
        comparing: [i],
        swapping: [],
        sorted: Array.from({ length: i }, (_, idx) => idx)
      });
      
      while (j >= 0 && tempArr[j] > key) {
        steps.push({
          array: [...tempArr],
          comparing: [j, j + 1],
          swapping: [],
          sorted: []
        });
        
        tempArr[j + 1] = tempArr[j];
        steps.push({
          array: [...tempArr],
          comparing: [],
          swapping: [j, j + 1],
          sorted: []
        });
        j--;
      }
      tempArr[j + 1] = key;
    }
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx)
    });
    
    return steps;
  };

  const mergeSort = (arr) => {
    const steps = [];
    let tempArr = [...arr];
    
    const merge = (left, mid, right) => {
      const leftArr = tempArr.slice(left, mid + 1);
      const rightArr = tempArr.slice(mid + 1, right + 1);
      
      let i = 0, j = 0, k = left;
      
      while (i < leftArr.length && j < rightArr.length) {
        steps.push({
          array: [...tempArr],
          comparing: [left + i, mid + 1 + j],
          swapping: [],
          sorted: []
        });
        
        if (leftArr[i] <= rightArr[j]) {
          tempArr[k] = leftArr[i];
          i++;
        } else {
          tempArr[k] = rightArr[j];
          j++;
        }
        k++;
        
        steps.push({
          array: [...tempArr],
          comparing: [],
          swapping: [k - 1],
          sorted: []
        });
      }
      
      while (i < leftArr.length) {
        tempArr[k] = leftArr[i];
        steps.push({
          array: [...tempArr],
          comparing: [],
          swapping: [k],
          sorted: []
        });
        i++;
        k++;
      }
      
      while (j < rightArr.length) {
        tempArr[k] = rightArr[j];
        steps.push({
          array: [...tempArr],
          comparing: [],
          swapping: [k],
          sorted: []
        });
        j++;
        k++;
      }
    };
    
    const mergeSortHelper = (left, right) => {
      if (left < right) {
        const mid = Math.floor((left + right) / 2);
        mergeSortHelper(left, mid);
        mergeSortHelper(mid + 1, right);
        merge(left, mid, right);
      }
    };
    
    mergeSortHelper(0, arr.length - 1);
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: arr.length }, (_, idx) => idx)
    });
    
    return steps;
  };

  const quickSort = (arr) => {
    const steps = [];
    let tempArr = [...arr];
    
    const partition = (low, high) => {
      const pivot = tempArr[high];
      let i = low - 1;
      
      for (let j = low; j < high; j++) {
        steps.push({
          array: [...tempArr],
          comparing: [j, high],
          swapping: [],
          sorted: []
        });
        
        if (tempArr[j] < pivot) {
          i++;
          if (i !== j) {
            [tempArr[i], tempArr[j]] = [tempArr[j], tempArr[i]];
            steps.push({
              array: [...tempArr],
              comparing: [],
              swapping: [i, j],
              sorted: []
            });
          }
        }
      }
      
      [tempArr[i + 1], tempArr[high]] = [tempArr[high], tempArr[i + 1]];
      steps.push({
        array: [...tempArr],
        comparing: [],
        swapping: [i + 1, high],
        sorted: []
      });
      
      return i + 1;
    };
    
    const quickSortHelper = (low, high) => {
      if (low < high) {
        const pi = partition(low, high);
        quickSortHelper(low, pi - 1);
        quickSortHelper(pi + 1, high);
      }
    };
    
    quickSortHelper(0, arr.length - 1);
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: arr.length }, (_, idx) => idx)
    });
    
    return steps;
  };

  const heapSort = (arr) => {
    const steps = [];
    let tempArr = [...arr];
    const n = arr.length;
    
    const heapify = (n, i) => {
      let largest = i;
      let left = 2 * i + 1;
      let right = 2 * i + 2;
      
      if (left < n && tempArr[left] > tempArr[largest]) {
        largest = left;
      }
      
      if (right < n && tempArr[right] > tempArr[largest]) {
        largest = right;
      }
      
      if (largest !== i) {
        steps.push({
          array: [...tempArr],
          comparing: [i, largest],
          swapping: [],
          sorted: []
        });
        
        [tempArr[i], tempArr[largest]] = [tempArr[largest], tempArr[i]];
        steps.push({
          array: [...tempArr],
          comparing: [],
          swapping: [i, largest],
          sorted: []
        });
        
        heapify(n, largest);
      }
    };
    
    // Build heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapify(n, i);
    }
    
    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
      [tempArr[0], tempArr[i]] = [tempArr[i], tempArr[0]];
      steps.push({
        array: [...tempArr],
        comparing: [],
        swapping: [0, i],
        sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx)
      });
      
      heapify(i, 0);
    }
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx)
    });
    
    return steps;
  };

  const radixSort = (arr) => {
    const steps = [];
    let tempArr = [...arr];
    
    const getMax = (arr) => Math.max(...arr);
    
    const countingSort = (exp) => {
      const output = new Array(tempArr.length);
      const count = new Array(10).fill(0);
      
      // Store count of occurrences
      for (let i = 0; i < tempArr.length; i++) {
        count[Math.floor(tempArr[i] / exp) % 10]++;
      }
      
      // Change count[i] to actual position
      for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
      }
      
      // Build output array
      for (let i = tempArr.length - 1; i >= 0; i--) {
        const digit = Math.floor(tempArr[i] / exp) % 10;
        output[count[digit] - 1] = tempArr[i];
        count[digit]--;
        
        const currentOutput = [...output];
        for (let k = 0; k < currentOutput.length; k++) {
          if (currentOutput[k] === undefined) {
            currentOutput[k] = tempArr[k];
          }
        }
        
        steps.push({
          array: [...currentOutput],
          comparing: [i],
          swapping: [],
          sorted: []
        });
      }
      
      tempArr = [...output];
      steps.push({
        array: [...tempArr],
        comparing: [],
        swapping: [],
        sorted: []
      });
    };
    
    const max = getMax(tempArr);
    
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      countingSort(exp);
    }
    
    steps.push({
      array: [...tempArr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: tempArr.length }, (_, idx) => idx)
    });
    
    return steps;
  };

  const algorithms = {
    bubbleSort: { name: 'Bubble Sort', fn: bubbleSort },
    selectionSort: { name: 'Selection Sort', fn: selectionSort },
    insertionSort: { name: 'Insertion Sort', fn: insertionSort },
    mergeSort: { name: 'Merge Sort', fn: mergeSort },
    quickSort: { name: 'Quick Sort', fn: quickSort },
    heapSort: { name: 'Heap Sort', fn: heapSort },
    radixSort: { name: 'Radix Sort', fn: radixSort }
  };

  const startSorting = async () => {
    // Clear any existing animation
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }

    let sortSteps = steps;
    
    if (steps.length === 0) {
      try {
        console.log('Generating steps for', selectedAlgorithm, 'with array:', array);
        sortSteps = algorithms[selectedAlgorithm].fn([...array]);
        console.log('Generated', sortSteps.length, 'steps');
        setSteps(sortSteps);
        setCurrentStep(0);
      } catch (error) {
        console.error('Error generating sorting steps:', error);
        return;
      }
    }
    
    setIsPlaying(true);
    isPlayingRef.current = true;
    
    if (mode === 'automatic' || mode === 'continuous') {
      // Run animation
      for (let i = currentStep; i < sortSteps.length && isPlayingRef.current; i++) {
        const step = sortSteps[i];
        setArray([...step.array]);
        setComparingIndices([...step.comparing]);
        setSwappingIndices([...step.swapping]);
        setSortedIndices([...step.sorted]);
        setCurrentStep(i);
        
        const delay = Math.max(10, 210 - speed);
        await sleep(delay);
      }
      
      // Auto-restart in automatic mode
      if (mode === 'automatic' && isPlayingRef.current) {
        animationRef.current = setTimeout(() => {
          if (isPlayingRef.current) {
            generateRandomArray();
            setTimeout(() => {
              if (isPlayingRef.current) {
                startSorting();
              }
            }, 1000);
          }
        }, 2000);
      }
    }
    
    if (isPlayingRef.current) {
      setIsPlaying(false);
      isPlayingRef.current = false;
    }
  };

  const pauseSorting = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
  };

  const resetArray = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
    generateRandomArray();
  };

  const nextStep = async () => {
    let sortSteps = steps;
    
    if (steps.length === 0) {
      try {
        sortSteps = algorithms[selectedAlgorithm].fn([...array]);
        setSteps(sortSteps);
        setCurrentStep(0);
        
        if (sortSteps.length > 0) {
          const step = sortSteps[0];
          setArray([...step.array]);
          setComparingIndices([...step.comparing]);
          setSwappingIndices([...step.swapping]);
          setSortedIndices([...step.sorted]);
        }
        return;
      } catch (error) {
        console.error('Error generating steps:', error);
        return;
      }
    }
    
    if (currentStep < sortSteps.length - 1) {
      const nextStepIndex = currentStep + 1;
      const step = sortSteps[nextStepIndex];
      setArray([...step.array]);
      setComparingIndices([...step.comparing]);
      setSwappingIndices([...step.swapping]);
      setSortedIndices([...step.sorted]);
      setCurrentStep(nextStepIndex);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      const prevStepIndex = currentStep - 1;
      const step = steps[prevStepIndex];
      setArray([...step.array]);
      setComparingIndices([...step.comparing]);
      setSwappingIndices([...step.swapping]);
      setSortedIndices([...step.sorted]);
      setCurrentStep(prevStepIndex);
    }
  };

  const getBarColor = (index) => {
    if (sortedIndices.includes(index)) return darkMode ? '#10b981' : '#059669';
    if (swappingIndices.includes(index)) return darkMode ? '#f59e0b' : '#d97706';
    if (comparingIndices.includes(index)) return darkMode ? '#ef4444' : '#dc2626';
    return darkMode ? '#6b7280' : '#9ca3af';
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, []);

  const maxValue = Math.max(...array) || 1;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">DSA Sorting Visualizer</h1>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                } transition-colors`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              {/* Algorithm Selection */}
              <select
                value={selectedAlgorithm}
                onChange={(e) => {
                  setSelectedAlgorithm(e.target.value);
                  setSteps([]);
                  setCurrentStep(0);
                }}
                disabled={isPlaying}
                className={`px-3 py-2 rounded-lg border ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
              >
                {Object.entries(algorithms).map(([key, { name }]) => (
                  <option key={key} value={key}>{name}</option>
                ))}
              </select>

              {/* Control Buttons */}
              <div className="flex items-center space-x-2">
                {mode === 'step' && (
                  <>
                    <button
                      onClick={prevStep}
                      disabled={currentStep === 0}
                      className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={nextStep}
                      disabled={currentStep >= steps.length - 1 && steps.length > 0}
                      className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Next →
                    </button>
                  </>
                )}
                
                {(mode === 'continuous' || mode === 'automatic') && (
                  <button
                    onClick={isPlaying ? pauseSorting : startSorting}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    <span>{isPlaying ? 'Pause' : mode === 'automatic' ? 'Start Auto' : 'Start'}</span>
                  </button>
                )}
                
                <button
                  onClick={resetArray}
                  disabled={isPlaying && mode === 'automatic'}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <RotateCcw size={16} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-3">
              <Settings size={18} />
              <span className="font-medium">Settings:</span>
            </div>
            
            {/* Mode Selection */}
            <div className="flex items-center space-x-3">
              <label className="text-sm font-medium">Mode:</label>
              <select
                value={mode}
                onChange={(e) => {
                  setMode(e.target.value);
                  if (isPlaying) {
                    pauseSorting();
                  }
                }}
                disabled={isPlaying && mode === 'automatic'}
                className={`px-3 py-2 rounded-lg border text-sm ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
              >
                <option value="continuous">Continuous</option>
                <option value="automatic">Automatic</option>
                <option value="step">Step-by-Step</option>
              </select>
            </div>

            {/* Speed Control */}
            <div className="flex items-center space-x-3">
              <label className="text-sm font-medium">Speed:</label>
              <div className="flex items-center space-x-2">
                <span className="text-xs">Slow</span>
                <input
                  type="range"
                  min="1"
                  max="200"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  disabled={isPlaying && mode === 'automatic'}
                  className="w-24"
                />
                <span className="text-xs">Fast</span>
              </div>
            </div>

            {/* Array Size Control */}
            <div className="flex items-center space-x-3">
              <label className="text-sm font-medium">Size:</label>
              <div className="flex items-center space-x-2">
                <span className="text-xs">10</span>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={arraySize}
                  onChange={(e) => setArraySize(Number(e.target.value))}
                  disabled={isPlaying && mode === 'automatic'}
                  className="w-24"
                />
                <span className="text-xs">100</span>
              </div>
            </div>

            {steps.length > 0 && (
              <div className="flex items-center space-x-3">
                <span className="text-sm">
                  Step: {currentStep + 1} / {steps.length}
                </span>
                {mode === 'automatic' && isPlaying && (
                  <span className="text-sm text-green-500 font-medium">
                    🔄 Auto Mode Active
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-50'} border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      } py-3`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <span className="font-medium">Legend:</span>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Comparing</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span>Swapping</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Sorted</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-4 h-4 ${darkMode ? 'bg-gray-500' : 'bg-gray-400'} rounded`}></div>
              <span>Unsorted</span>
            </div>
            
            {/* Mode Description */}
            <div className="ml-auto flex items-center space-x-4 text-xs">
              <div className={`px-2 py-1 rounded ${
                mode === 'automatic' ? 'bg-green-100 text-green-800' : 
                mode === 'continuous' ? 'bg-blue-100 text-blue-800' : 
                'bg-purple-100 text-purple-800'
              }`}>
                {mode === 'automatic' && '🔄 Automatic: Runs continuously with auto-restart'}
                {mode === 'continuous' && '▶️ Continuous: Runs once from start to finish'}
                {mode === 'step' && '👆 Step: Manual control with next/previous buttons'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visualization */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-end justify-center space-x-1" style={{ height: '400px' }}>
          {array.map((value, index) => (
            <div
              key={`${index}-${value}`}
              className="transition-all duration-200 ease-in-out rounded-t-sm"
              style={{
                height: `${(value / maxValue) * 350}px`,
                width: `${Math.max(800 / array.length - 1, 2)}px`,
                backgroundColor: getBarColor(index),
                minWidth: '2px'
              }}
              title={`Index: ${index}, Value: ${value}`}
            />
          ))}
        </div>
      </div>

      {/* Algorithm Info */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} mt-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">
              Current Algorithm: {algorithms[selectedAlgorithm].name}
            </h3>
            <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {selectedAlgorithm === 'bubbleSort' && 'Bubble Sort compares adjacent elements and swaps them if they are in wrong order. Time Complexity: O(n²)'}
              {selectedAlgorithm === 'selectionSort' && 'Selection Sort finds the minimum element and places it at the beginning. Time Complexity: O(n²)'}
              {selectedAlgorithm === 'insertionSort' && 'Insertion Sort builds the sorted array one item at a time. Time Complexity: O(n²)'}
              {selectedAlgorithm === 'mergeSort' && 'Merge Sort divides the array into halves and merges them in sorted order. Time Complexity: O(n log n)'}
              {selectedAlgorithm === 'quickSort' && 'Quick Sort picks a pivot and partitions the array around it. Time Complexity: O(n log n) average'}
              {selectedAlgorithm === 'heapSort' && 'Heap Sort uses a binary heap data structure. Time Complexity: O(n log n)'}
              {selectedAlgorithm === 'radixSort' && 'Radix Sort sorts by individual digits from least to most significant. Time Complexity: O(d×n)'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortingVisualizer;