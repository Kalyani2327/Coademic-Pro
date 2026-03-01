import { useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import { Play, Send, Save, Terminal, ChevronRight, RotateCcw, Sun, Moon } from "lucide-react";
import { motion } from "motion/react";

export default function IDE() {
  const [code, setCode] = useState(`def solve_problem(nums, target):
    # Find two numbers that sum to target
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []

# Test cases
print(solve_problem([2, 7, 11, 15], 9))
`);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [language, setLanguage] = useState("python");
  const [theme, setTheme] = useState<"light" | "vs-dark">("light");

  const handleRun = () => {
    setIsRunning(true);
    setOutput("Running code...\n");
    
    // Simulate code execution
    setTimeout(() => {
      setOutput((prev) => prev + "> [0, 1]\n> Execution finished successfully.");
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-72px)] flex flex-col bg-white">
      {/* IDE Header */}
      <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-slate-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Problem:</span>
            <span className="text-sm font-bold text-slate-900">Two Sum</span>
          </div>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg px-3 py-1 text-xs text-slate-600 focus:outline-none focus:border-brand-red"
          >
            <option value="python">Python 3</option>
            <option value="java">Java 17</option>
            <option value="cpp">C++ 20</option>
          </select>

          <button 
            onClick={() => setTheme(theme === "light" ? "vs-dark" : "light")}
            className="flex items-center gap-2 px-3 py-1 rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-brand-red/5 transition-all"
            title="Toggle Theme"
          >
            {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            <span className="hidden sm:inline">{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCode("")}
            className="p-2 text-slate-400 hover:text-brand-red transition-colors"
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-brand-red/5 transition-all">
            <Save size={16} /> Save
          </button>
          <button 
            onClick={handleRun}
            disabled={isRunning}
            className="btn-primary py-1.5 px-6 text-sm flex items-center gap-2"
          >
            {isRunning ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Play size={16} fill="currentColor" />}
            Run
          </button>
          <button className="bg-blue-600 text-white px-6 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-all flex items-center gap-2">
            <Send size={16} /> Submit
          </button>
        </div>
      </div>

      {/* IDE Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Problem Statement */}
        <div className="w-1/3 border-r border-slate-100 p-8 overflow-y-auto bg-slate-50/50">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 text-[10px] font-bold uppercase">Easy</span>
            <span className="text-slate-400 text-xs">ID: 1024</span>
          </div>
          <h2 className="text-2xl font-display font-bold mb-6 text-slate-900">Two Sum</h2>
          <div className="prose text-slate-600 text-sm leading-relaxed space-y-4">
            <p>Given an array of integers <code className="bg-brand-red/5 px-1 rounded text-blue-600">nums</code> and an integer <code className="bg-brand-red/5 px-1 rounded text-blue-600">target</code>, return indices of the two numbers such that they add up to <code className="bg-brand-red/5 px-1 rounded text-blue-600">target</code>.</p>
            <p>You may assume that each input would have exactly one solution, and you may not use the same element twice.</p>
            <p>You can return the answer in any order.</p>
            
            <div className="bg-brand-red/5 p-4 rounded-xl border border-brand-red/10 mt-8">
              <span className="text-xs font-bold text-slate-900 block mb-2 uppercase tracking-wider">Example 1:</span>
              <pre className="text-xs font-mono text-slate-700">
                Input: nums = [2,7,11,15], target = 9{"\n"}
                Output: [0,1]{"\n"}
                Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
              </pre>
            </div>
          </div>
        </div>

        {/* Editor & Console */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage="python"
              theme={theme}
              value={code}
              onChange={(value) => setCode(value || "")}
              options={{
                fontSize: 14,
                fontFamily: "JetBrains Mono",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: "on",
                roundedSelection: false,
                padding: { top: 20 },
              }}
            />
          </div>
          
          {/* Console */}
          <div className="h-48 border-t border-slate-100 bg-white flex flex-col">
            <div className="h-10 border-b border-slate-100 flex items-center px-6 gap-2 bg-slate-50">
              <Terminal size={14} className="text-brand-red" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Output Console</span>
            </div>
            <div className="flex-1 p-4 font-mono text-xs text-slate-600 overflow-y-auto">
              {output ? (
                <pre className="whitespace-pre-wrap">{output}</pre>
              ) : (
                <span className="text-slate-400 italic">Run your code to see the output here...</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
