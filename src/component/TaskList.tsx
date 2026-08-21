import { Dispatch, SetStateAction, useState } from "react";
import { Task } from "../app/tasks/page";


type Props = {
    tasklist: Task[];
    setTasks: Dispatch<SetStateAction<Task[]>>
};

export default function TaskList({ tasklist, setTasks }: Props) {
    const [input, setInput] = useState("");
    function addTask() {
        //    input khali xa ki xaina check garna trim use garako
        if (input.trim() === "") {
            return;
        }

        // new task add garako
        const newTask: Task = {
            id: crypto.randomUUID(),
            title: input,
            iscompleted: false,
        };
        // setTasks function call garyera old task list ma new task list add garyako
        setTasks((prevTasks) => [...prevTasks, newTask]);
        setInput("");
    }

    function completeTask(id: string) {
        // check garna task id match garyo ki xaina ani tyo task ko iscompleted value change garna
        const updatedTasks = tasklist.map((task) =>
            task.id === id
                ? { ...task, iscompleted: !task.iscompleted }
                : task
        );

        setTasks(updatedTasks);
    }

    function deleteTask(id: string) {
        const updatedTasks = tasklist.filter(
            (task) => task.id !== id
        );

        setTasks(updatedTasks);
    }


    return (
        <>
            <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-4 py-10">

                <div className="mx-auto mt-6 w-full max-w-xl">

                    <div className="mb-8 text-center">

                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-3xl font-bold text-white shadow-lg shadow-blue-500/30">
                            ✓
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-white">
                            My Tasks
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Manage your daily tasks easily
                        </p>

                    </div>


                    <div className="flex gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 shadow-2xl shadow-black/20 backdrop-blur-xl">

                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Enter task"
                            className="flex-1 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/20"
                        />

                        <button
                            onClick={addTask}
                            className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-600 hover:to-indigo-700 hover:shadow-xl active:translate-y-0"
                        >
                            + Add Task
                        </button>

                    </div>


                    <ul className="mt-7 space-y-4">

                        {tasklist.map((task) => (

                            <li
                                key={task.id}
                                className={`group flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                                    task.iscompleted
                                        ? "border-green-400/20 bg-green-500/10"
                                        : "border-white/10 bg-white/10"
                                }`}
                            >

                                <div className="min-w-0 flex-1">

                                    <p
                                        className={`font-semibold transition-all duration-200 ${
                                            task.iscompleted
                                                ? "text-green-400 line-through"
                                                : "text-white"
                                        }`}
                                    >
                                        {task.title}
                                    </p>

                                    <span
                                        className={`mt-1 inline-flex items-center gap-1.5 text-xs font-medium ${
                                            task.iscompleted
                                                ? "text-green-400"
                                                : "text-slate-400"
                                        }`}
                                    >

                                        <span
                                            className={`h-2 w-2 rounded-full ${
                                                task.iscompleted
                                                    ? "bg-green-400 shadow-sm shadow-green-400"
                                                    : "bg-amber-400 shadow-sm shadow-amber-400"
                                            }`}
                                        />

                                        {task.iscompleted
                                            ? "Completed"
                                            : "Pending"}

                                    </span>

                                </div>


                                <button
                                    onClick={() => completeTask(task.id)}
                                    className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                                        task.iscompleted
                                            ? "bg-slate-600 hover:bg-slate-700"
                                            : "bg-emerald-500 hover:bg-emerald-600"
                                    }`}
                                >
                                    {task.iscompleted ? "Undo" : "Complete"}
                                </button>


                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="shrink-0 rounded-xl bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-500 hover:text-white hover:shadow-md hover:shadow-red-500/20"
                                >
                                    Delete
                                </button>

                            </li>

                        ))}

                    </ul>

                </div>
            </div>
        </>
    );
}