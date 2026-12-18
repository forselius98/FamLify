import WalletConnect from "../wallet/WalletConnect";
import TaskApproval from "./TaskApproval";
import ParentSidebar from "./ParentSidebar";

export default function ParentDashboard() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      <ParentSidebar />

      <main className="flex-1 p-6 md:p-10">
        <header className="mb-10">
          <p className="text-sm text-[#8B7DBE] font-medium">
            Your family at a glance
          </p>

          <h1 className="text-3xl font-bold text-[#344054] mt-1">
            Welcome back, Parent!
          </h1>

          <p className="text-[#667085] mt-2">
            Here`s what`s happening with your family today.
          </p>
        </header>

        <div className="mb-8">
          <WalletConnect />
        </div>

        {/* Family overview */}
        <section>
          <h2 className="text-lg font-semibold text-[#344054] mb-4">
            Family overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              { label: "Activities today", value: "4" },
              { label: "Tasks completed", value: "8" },
              { label: "Family points", value: "250" },
              { label: "Pending approvals", value: "2" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-5 border border-[#EAE7EF]"
              >
                <p className="text-sm text-[#667085]">{item.label}</p>
                <p className="text-3xl font-bold text-[#344054] mt-3">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Today's Tasks */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#344054]">
              Today`s Tasks
            </h2>

            <button className="text-sm font-medium text-[#8B7DBE]">
              View all
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#EAE7EF] overflow-hidden">
            {[
              { task: "Clean your room", person: "Child 1", status: "Pending" },
              {
                task: "Take out the trash",
                person: "Child 2",
                status: "Completed",
              },
              {
                task: "Set the dinner table",
                person: "Child 2",
                status: "Pending approval",
              },
            ].map((item) => (
              <div
                key={item.task}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-[#EAE7EF] last:border-0"
              >
                <div>
                  <p className="font-medium text-[#344054]">{item.task}</p>

                  <p className="text-sm text-[#98A2B3] mt-1">{item.person}</p>
                </div>

                <span className="text-sm text-[#667085] bg-[#F8F7F4] px-3 py-1 rounded-full w-fit">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>
        <TaskApproval />
      </main>
    </div>
  );
}
