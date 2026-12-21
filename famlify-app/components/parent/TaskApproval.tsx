"use client";

import { useAccount, usePublicClient, useWriteContract } from "wagmi";
import { keccak256, stringToHex } from "viem";
import { FAMILY_POINTS_ADDRESS, FAMILY_POINTS_ABI } from "@/lib/familyPoints";
import { useEffect, useRef, useState } from "react";
import { getTasks, saveTasks } from "@/lib/storage";
import type { Task } from "@/types";

export default function TaskApproval() {
  const { address, isConnected, chainId } = useAccount();
  const publicClient = usePublicClient();
  const { writeContractAsync, isPending } = useWriteContract();

  const [showForm, setShowForm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [taskName, setTaskName] = useState("");
  const [assignedTo, setAssingnedTo] = useState("Child 1");
  const [points, setPoints] = useState("10");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isApproving, setIsApproving] = useState(false);

  const approvalLock = useRef(false);

  useEffect(() => {
    const savedTasks = getTasks();

    const timeout = window.setTimeout(() => {
      setTasks(savedTasks);
      setIsLoaded(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    saveTasks(tasks);
  }, [tasks, isLoaded]);

  // Create new tasks
  function handleAddTask() {
    if (!taskName.trim() || Number(points) <= 0) return;

    const newTask: Task = {
      id: Date.now(),
      title: taskName.trim(),
      assignedTo,
      points: Number(points),
      status: "pending",
    };

    setTasks((current) => [...current, newTask]);
    setTaskName("");
    setAssingnedTo("Child 1");
    setPoints("10");
    setShowForm(false);
  }

  // Approval from parent
  async function handleApproveTask(taskId: number) {
    const task = tasks.find((item) => item.id === taskId);

    if (!task || task.status !== "completed" || approvalLock.current) {
      return;
    }

    if (!address || !isConnected) {
      alert("Connect your wallet first.");
      return;
    }

    if (chainId !== 11155111) {
      alert("Please connect to Sepolia.");
      return;
    }

    if (!publicClient) return;

    approvalLock.current = true;

    try {
      setIsApproving(true);

      const childId = keccak256(stringToHex(task.assignedTo));

      const hash = await writeContractAsync({
        address: FAMILY_POINTS_ADDRESS,
        abi: FAMILY_POINTS_ABI,
        functionName: "awardPoints",
        args: [childId, BigInt(task.points)],
      });

      const receipt = await publicClient.waitForTransactionReceipt({ hash });

      if (receipt.status !== "success") {
        throw new Error("Transaction failed.");
      }

      const updatedTasks = tasks.map((item) =>
        item.id === taskId ? { ...item, status: "approved" as const } : item,
      );

      setTasks(updatedTasks);
      saveTasks(updatedTasks);
    } catch (error) {
      console.error("Failed to award points:", error);
      alert("Could not award points. Please try again.");
    } finally {
      setIsApproving(false);
      approvalLock.current = false;
    }
  }

  const activeTasks = tasks.filter((task) => task.status !== "approved");

  const approvedTasks = tasks.filter((task) => task.status === "approved");

  return (
    <section id="tasks" className="mt-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-[#344054]">Manage Tasks</h2>

        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-xl bg-[#8B7DBE] px-4 py-2 text-sm font-medium text-white hover:bg-[#7869AA]"
        >
          + Add task
        </button>
      </div>

      {showForm && (
        <form className="mb-5 rounded-2xl border border-[#EAE7EF] bg-white p-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-[#344054]">
              Task name
            </label>
            <input
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="Enter task name"
              className="w-full rounded-xl border border-[#EAE7EF] p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#344054]">
              Assign to
            </label>
            <select
              value={assignedTo}
              onChange={(e) => setAssingnedTo(e.target.value)}
              className="w-full rounded-xl border border-[#EAE7EF] bg-white p-3 text-sm"
            >
              <option>Child 1</option>
              <option>Child 2</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#344054]">
              Points
            </label>
            <input
              type="number"
              min="1"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              className="w-full rounded-xl border border-[#EAE7EF] p-3 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="rounded-xl bg-[#8B7DBE] px-5 py-2 text-sm font-medium text-white"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleAddTask}
            className="rounded-xl bg-[#8B7DBE] px-5 py-2 text-sm font-medium text-white"
          >
            Create task
          </button>
        </form>
      )}

      {/* Active Tasks */}
      <div className="mb-6">
        <h3 className="mb-3 font-semibold text-[#344054]">
          Active Tasks ({activeTasks.length})
        </h3>

        {activeTasks.length === 0 ? (
          <div className="rounded-xl border border-[#EAE7EF] bg-white p-4">
            <p className="text-sm text-[#667085]">No active tasks.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activeTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-xl border border-[#EAE7EF] bg-white p-4"
              >
                <div>
                  <p className="font-medium text-[#344054]">{task.title}</p>
                  <p className="text-sm text-[#667085]">
                    {task.assignedTo} · {task.points} points
                  </p>
                </div>

                {task.status === "pending" && (
                  <span className="rounded-full bg-[#F8F7F4] px-3 py-1 text-sm text-[#667085]">
                    Pending
                  </span>
                )}

                {task.status === "completed" && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-green-600">Completed</span>
                    <button
                      disabled={isApproving || isPending}
                      onClick={() => handleApproveTask(task.id)}
                      className="rounded-xl bg-[#8B7DBE] px-3 py-2 text-sm text-white hover:bg-[#7869AA]"
                    >
                      {isApproving ? "Processing..." : "Approve"}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Task History */}
      <div className="rounded-2xl border border-[#EAE7EF] bg-white p-4">
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="flex w-full items-center justify-between text-left"
        >
          <span className="font-semibold text-[#344054]">
            Task History ({approvedTasks.length})
          </span>

          <span className="text-sm text-[#8B7DBE]">
            {showHistory ? "Hide" : "Show"}
          </span>
        </button>

        {showHistory && (
          <div className="mt-4 space-y-3">
            {approvedTasks.length === 0 ? (
              <p className="text-sm text-[#667085]">No approved tasks yet.</p>
            ) : (
              approvedTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between rounded-xl border border-[#EAE7EF] p-4"
                >
                  <div>
                    <p className="font-medium text-[#344054]">{task.title}</p>
                    <p className="text-sm text-[#667085]">
                      {task.assignedTo} · {task.points} points
                    </p>
                  </div>

                  <span className="text-sm font-medium text-green-600">
                    Approved
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <div className="mt-5 rounded-2xl border border-[#EAE7EF] bg-white p-5">
        <p className="text-sm text-[#667085]">
          Create and assign tasks to your family members.
        </p>
      </div>
    </section>
  );
}
