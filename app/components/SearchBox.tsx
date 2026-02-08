// Components that need state/events are Client Components
"use client"; // directive, need this because all components by default are Server Components that cannot use useState, useEffect

/*
useState
	•	React 的 状态 Hook
	•	用来在组件里保存数据
	•	数据变化会触发重新渲染 UI
useEffect
	•	React 的 副作用 Hook
	•	用来做这些事：
	•	请求数据
	•	操作 DOM
	•	订阅 / 取消订阅
	•	定时器
 */
import { useState } from "react";

type Props = {
    onSearch: (username: string) => void;
    isLoading: boolean;
};
/*
SearchBox 是一个 React 组件（函数组件）。
	•	{ onSearch, isLoading } 是 解构：等价于 props.onSearch、props.isLoading。
	•	: Props 表示这个参数对象必须符合上面 Props 的结构
 */
export default function SearchBox({ onSearch, isLoading }: Props) {
    /*	•	value：输入框当前文本（状态）。
	•	setValue：改变 value 的函数。
	•	初始值是空字符串 ""。
	•	为什么要 state？因为输入框是“可控组件”（input 的 value 由 React 状态控制）。

     */
    const [value, setValue] = useState("");

    /*
     onSubmit={(e) => { 这是一个‘提交表单触发“的时间处理函数
     e.preventDefault(); 阻止默认行为，用自己的ts处理
     style={{ display: "flex", gap: 8 }}：
        •	style 在 JSX 里不是字符串，而是一个对象。
	    •	外层 { ... }：表示“这里进入 JS 表达式”。
	    •	里面 { display: "flex", gap: 8 }：是真正的样式对象。
        所以你看到的是 两层花括号：
	    •	第一层：告诉 JSX “这是 JS”
	    •	第二层：JS 里的对象字面量
     */
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                const u = value.trim();
                if (u) onSearch(u);
            }}
            style={{ display: "flex", gap: 8 }}
        >
            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Enter GitHub username (e.g., torvalds)"
                style={{ padding: 8, flex: 1 }}
            />
            <button type="submit" disabled={isLoading} style={{ padding: "8px 12px" }}>
                {isLoading ? "Searching..." : "Search"}
            </button>
        </form>
    );
}