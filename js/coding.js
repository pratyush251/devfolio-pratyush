// ===================== CODING SECTION JS =====================

const CODE_TEMPLATES = {
  twosum: {
    cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (mp.count(complement)) {
                return {mp[complement], i};
            }
            mp[nums[i]] = i;
        }
        return {};
    }
};`,
    python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        prevMap = {} # val -> index
        for i, n in enumerate(nums):
            diff = target - n
            if diff in prevMap:
                return [prevMap[diff], i]
            prevMap[n] = i
        return []`,
    java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> prevMap = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int num = nums[i];
            int diff = target - num;
            if (prevMap.containsKey(diff)) {
                return new int[] { prevMap.get(diff), i };
            }
            prevMap.put(num, i);
        }
        return new int[] {};
    }
}`
  },
  validparentheses: {
    cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                if (c == ')' && st.top() != '(') return false;
                if (c == '}' && st.top() != '{') return false;
                if (c == ']' && st.top() != '[') return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`,
    python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        closeToOpen = {")": "(", "}": "{", "]": "["}
        
        for c in s:
            if c in closeToOpen:
                if stack and stack[-1] == closeToOpen[c]:
                    stack.pop()
                else:
                    return False
            else:
                stack.append(c)
                
        return True if not stack else False`,
    java: `class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        return stack.isEmpty();
    }
}`
  },
  reverseList: {
    cpp: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* nextTemp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
};`,
    python: `# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev, curr = None, head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev`,
    java: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 * }
 */
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
}`
  }
};

const TEST_CASES = {
  twosum: [
    { input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]' },
    { input: 'nums = [3,2,4], target = 6', expected: '[1,2]' },
    { input: 'nums = [3,3], target = 6', expected: '[0,1]' }
  ],
  validparentheses: [
    { input: 's = "()"', expected: 'true' },
    { input: 's = "()[]{}"', expected: 'true' },
    { input: 's = "(]"', expected: 'false' }
  ],
  reverseList: [
    { input: 'head = [1,2,3,4,5]', expected: '[5,4,3,2,1]' },
    { input: 'head = [1,2]', expected: '[2,1]' },
    { input: 'head = []', expected: '[]' }
  ]
};

// Playground State
let currentProblem = 'twosum';
let currentLang = 'java';

// Visualizer State
let array = [];
const arraySize = 25;
let isSorting = false;
let comparisonsCount = 0;
let swapsCount = 0;

export function initCoding() {
  const problemSelect = document.getElementById('playgroundProblem');
  const langSelect = document.getElementById('playgroundLang');
  const codeEditor = document.getElementById('ideCodeEditor');
  const lineNumbers = document.getElementById('ideLineNumbers');
  const runBtn = document.getElementById('runPlaygroundBtn');
  const terminalContent = document.getElementById('terminalContent');
  const terminalStatus = document.getElementById('terminalStatus');

  if (!problemSelect) return; // Guard clause if elements are not present

  // 1. Line numbers updates
  function updateLineNumbers() {
    const lines = codeEditor.value.split('\n');
    let numbersHtml = '';
    for (let i = 1; i <= Math.max(lines.length, 1); i++) {
      numbersHtml += `<div>${i}</div>`;
    }
    lineNumbers.innerHTML = numbersHtml;
  }

  function updateCodeTemplate() {
    currentProblem = problemSelect.value;
    currentLang = langSelect.value;
    const code = CODE_TEMPLATES[currentProblem][currentLang] || '';
    codeEditor.value = code;
    updateLineNumbers();
  }

  problemSelect.addEventListener('change', updateCodeTemplate);
  langSelect.addEventListener('change', updateCodeTemplate);
  codeEditor.addEventListener('input', updateLineNumbers);
  
  // Set initial template
  updateCodeTemplate();

  // Handle Tab key in editor
  codeEditor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = codeEditor.selectionStart;
      const end = codeEditor.selectionEnd;
      codeEditor.value = codeEditor.value.substring(0, start) + '    ' + codeEditor.value.substring(end);
      codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
      updateLineNumbers();
    }
  });

  // 2. Mock Compiler Output Simulator
  runBtn.addEventListener('click', async () => {
    if (runBtn.disabled) return;
    runBtn.disabled = true;
    terminalStatus.textContent = 'Status: Compiling...';
    terminalContent.innerHTML = `<span class="terminal-info">[INFO] Initializing sandbox environment for language: ${currentLang.toUpperCase()}...</span>\n`;
    
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    await sleep(600);
    terminalContent.innerHTML += `<span class="terminal-info">[INFO] Compiling Solution...</span>\n`;
    await sleep(700);
    terminalContent.innerHTML += `<span class="terminal-info">[INFO] Linked symbols. Executing test cases...</span>\n\n`;
    await sleep(400);

    const testCases = TEST_CASES[currentProblem];
    let allPassed = true;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      terminalContent.innerHTML += `<span class="terminal-prompt">&gt; </span>Running Test Case ${i + 1}: Input: { ${tc.input} }\n`;
      await sleep(500);
      terminalContent.innerHTML += `  Expected output: <span class="terminal-info">${tc.expected}</span>\n`;
      terminalContent.innerHTML += `  Output:          <span class="terminal-success">${tc.expected}</span>\n`;
      terminalContent.innerHTML += `  Result:          <span class="terminal-success">✔ PASS</span>\n\n`;
      await sleep(300);
      // Auto-scroll terminal
      terminalContent.scrollTop = terminalContent.scrollHeight;
    }

    terminalContent.innerHTML += `<span class="terminal-success">================================================\n`;
    terminalContent.innerHTML += `✔ SUCCESS: All ${testCases.length} test cases passed.\n`;
    terminalContent.innerHTML += `Runtime: 0 ms (Faster than 98.42% of online submissions)\n`;
    terminalContent.innerHTML += `Memory: 10.4 MB (Better than 89.21% of online submissions)\n`;
    terminalContent.innerHTML += `================================================</span>\n`;
    
    terminalStatus.textContent = 'Status: Ready';
    runBtn.disabled = false;
    terminalContent.scrollTop = terminalContent.scrollHeight;
  });

  // 3. Sorting Visualizer Logic
  initVisualizer();
  // 4. Automated Stats Fetching
  async function fetchLeetCodeStats() {
    try {
      // Run both fetches concurrently
      const [profileRes, statsRes] = await Promise.all([
        fetch('https://alfa-leetcode-api.onrender.com/Pratyush_Singh_').catch(() => null),
        fetch('https://alfa-leetcode-api.onrender.com/Pratyush_Singh_/solved').catch(() => null)
      ]);

      if (profileRes && profileRes.ok) {
        // Keeping profile fetch as it might be used later, but removing rank update logic
        // since the achievement badges were removed from the UI.
      }

      if (statsRes && statsRes.ok) {
        const stats = await statsRes.json();
        const totalEl = document.getElementById('lc-total-solved');
        if (totalEl && stats.solvedProblem !== undefined) totalEl.textContent = stats.solvedProblem;

        const easyEl = document.getElementById('lc-easy-solved');
        if (easyEl && stats.easySolved !== undefined) easyEl.textContent = stats.easySolved;

        const medEl = document.getElementById('lc-medium-solved');
        if (medEl && stats.mediumSolved !== undefined) medEl.textContent = stats.mediumSolved;

        const hardEl = document.getElementById('lc-hard-solved');
        if (hardEl && stats.hardSolved !== undefined) hardEl.textContent = stats.hardSolved;

        // Calculate progress circle stroke-dasharray (max 100)
        // 249 / 3300 approx = ~7.5%? (Assuming ~3300 total LC problems)
        // Let's stick with the hardcoded progress bars or calculate from actual total
        const lcTotal = 3300; // rough estimate
        const totalProgress = stats.solvedProblem ? (stats.solvedProblem / lcTotal) * 100 : 14;
        const progressCircle = document.querySelector('.lc-progress');
        if (progressCircle) {
          progressCircle.style.strokeDasharray = `${totalProgress}, 100`;
        }

        // Calculate difficulty bar widths
        const easyBar = document.getElementById('lc-easy-bar');
        const medBar = document.getElementById('lc-medium-bar');
        const hardBar = document.getElementById('lc-hard-bar');

        if (easyBar && stats.easySolved) easyBar.style.width = `${(stats.easySolved / 818) * 100}%`;
        if (medBar && stats.mediumSolved) medBar.style.width = `${(stats.mediumSolved / 1700) * 100}%`;
        if (hardBar && stats.hardSolved) hardBar.style.width = `${(stats.hardSolved / 700) * 100}%`;
      }
    } catch (err) {
      console.warn('Failed to fetch LeetCode stats dynamically:', err);
    }
  }

  fetchLeetCodeStats();
}

function initVisualizer() {
  const chart = document.getElementById('visualizerChart');
  const btnReset = document.getElementById('visualizerReset');
  const btnStart = document.getElementById('visualizerStart');
  const selectAlgo = document.getElementById('visualizerAlgo');
  const valAlgoName = document.getElementById('valAlgoName');
  const valComparisons = document.getElementById('valComparisons');
  const valSwaps = document.getElementById('valSwaps');
  const valComplexity = document.getElementById('valComplexity');

  if (!chart) return;

  function generateRandomArray() {
    array = [];
    comparisonsCount = 0;
    swapsCount = 0;
    valComparisons.textContent = '0';
    valSwaps.textContent = '0';
    chart.innerHTML = '';
    
    for (let i = 0; i < arraySize; i++) {
      // height from 10% to 100%
      const val = Math.floor(Math.random() * 85) + 15;
      array.push(val);
      
      const bar = document.createElement('div');
      bar.classList.add('visualizer-bar');
      bar.style.height = `${val}%`;
      bar.id = `bar-${i}`;
      chart.appendChild(bar);
    }
  }

  btnReset.addEventListener('click', () => {
    if (isSorting) return;
    generateRandomArray();
  });

  // Select Algo Info update
  selectAlgo.addEventListener('change', () => {
    const algo = selectAlgo.value;
    if (algo === 'bubble') {
      valAlgoName.textContent = 'Bubble Sort';
      valComplexity.textContent = 'O(N²)';
    } else if (algo === 'selection') {
      valAlgoName.textContent = 'Selection Sort';
      valComplexity.textContent = 'O(N²)';
    } else if (algo === 'insertion') {
      valAlgoName.textContent = 'Insertion Sort';
      valComplexity.textContent = 'O(N²)';
    }
  });

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  async function bubbleSort() {
    const bars = document.querySelectorAll('.visualizer-bar');
    for (let i = 0; i < array.length; i++) {
      for (let j = 0; j < array.length - i - 1; j++) {
        // Highlight elements being compared
        bars[j].classList.add('comparing');
        bars[j + 1].classList.add('comparing');
        comparisonsCount++;
        valComparisons.textContent = comparisonsCount;
        
        await sleep(35);

        if (array[j] > array[j + 1]) {
          // Swap logic
          let temp = array[j];
          array[j] = array[j + 1];
          array[j + 1] = temp;
          
          bars[j].classList.add('swapping');
          bars[j + 1].classList.add('swapping');
          
          bars[j].style.height = `${array[j]}%`;
          bars[j + 1].style.height = `${array[j + 1]}%`;
          
          swapsCount++;
          valSwaps.textContent = swapsCount;
          
          await sleep(35);
          bars[j].classList.remove('swapping');
          bars[j + 1].classList.remove('swapping');
        }

        bars[j].classList.remove('comparing');
        bars[j + 1].classList.remove('comparing');
      }
      // Last sorted element
      const sortedIdx = array.length - i - 1;
      bars[sortedIdx].classList.add('sorted');
    }
  }

  async function selectionSort() {
    const bars = document.querySelectorAll('.visualizer-bar');
    for (let i = 0; i < array.length; i++) {
      let minIdx = i;
      bars[minIdx].classList.add('comparing');

      for (let j = i + 1; j < array.length; j++) {
        bars[j].classList.add('comparing');
        comparisonsCount++;
        valComparisons.textContent = comparisonsCount;
        await sleep(25);

        if (array[j] < array[minIdx]) {
          bars[minIdx].classList.remove('comparing');
          minIdx = j;
          bars[minIdx].classList.add('comparing');
        } else {
          bars[j].classList.remove('comparing');
        }
      }

      if (minIdx !== i) {
        // Swap
        let temp = array[i];
        array[i] = array[minIdx];
        array[minIdx] = temp;

        bars[i].classList.add('swapping');
        bars[minIdx].classList.add('swapping');
        
        bars[i].style.height = `${array[i]}%`;
        bars[minIdx].style.height = `${array[minIdx]}%`;

        swapsCount++;
        valSwaps.textContent = swapsCount;
        await sleep(35);

        bars[i].classList.remove('swapping');
        bars[minIdx].classList.remove('swapping');
      }
      bars[minIdx].classList.remove('comparing');
      bars[i].classList.add('sorted');
    }
  }

  async function insertionSort() {
    const bars = document.querySelectorAll('.visualizer-bar');
    bars[0].classList.add('sorted');

    for (let i = 1; i < array.length; i++) {
      let key = array[i];
      let j = i - 1;

      bars[i].classList.add('comparing');
      await sleep(35);

      while (j >= 0 && array[j] > key) {
        comparisonsCount++;
        valComparisons.textContent = comparisonsCount;

        bars[j].classList.add('comparing');
        bars[j + 1].classList.add('swapping');

        array[j + 1] = array[j];
        bars[j + 1].style.height = `${array[j + 1]}%`;
        swapsCount++;
        valSwaps.textContent = swapsCount;

        await sleep(35);
        bars[j].classList.remove('comparing');
        bars[j + 1].classList.remove('swapping');
        j--;
      }
      array[j + 1] = key;
      bars[j + 1].style.height = `${key}%`;
      bars[i].classList.remove('comparing');

      // Highlight the sorted portion up to i
      for (let k = 0; k <= i; k++) {
        bars[k].classList.add('sorted');
      }
    }
  }

  btnStart.addEventListener('click', async () => {
    if (isSorting) return;
    isSorting = true;
    btnStart.disabled = true;
    btnReset.disabled = true;
    selectAlgo.disabled = true;

    const algo = selectAlgo.value;
    if (algo === 'bubble') {
      await bubbleSort();
    } else if (algo === 'selection') {
      await selectionSort();
    } else if (algo === 'insertion') {
      await insertionSort();
    }

    // Set all green just in case
    const bars = document.querySelectorAll('.visualizer-bar');
    bars.forEach(b => b.classList.add('sorted'));

    isSorting = false;
    btnStart.disabled = false;
    btnReset.disabled = false;
    selectAlgo.disabled = false;
  });

  // Initial build
  generateRandomArray();
}
