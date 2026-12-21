import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F7F4] flex flex-col items-center justify-center px-6 py-12">
      {/*Logo and intruduction */}
      <div className="text-center mb-12">
        <h1 className="text-5x1 front-bold text-[#344054ff]">
          Fam<span className="text-[#8B7DBE]">Lify</span>
        </h1>

        <p className="text-[#667085] mt-2">
          One Family. One Place. Better everydy life. Together.
        </p>
        <p className="text-[#667085]mt-2">
          Choose your profile to get started.
        </p>
      </div>

      {/*Profile selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
        {/**Parent profile */}
        <Link
          href={"/parent/login"} //palce the link to the parent profile
          className="bg-white rounded-3xl p-8 shadow-sm border border-[#E8E5EF]hover:shadow-lg hover:-translate-y-1 transition-all text-center"
        >
          <div className="text-5xl mb-5">🧑‍🧑‍🧒</div>

          <h2 className="text-2xl font-semibold text-[#344054]">Parent</h2>

          <p className="text-[667085] mt-3">
            Manage family activities, tasks and rewards.
          </p>

          <div className="mt-6 inline-block bg-[#EDE9F7] text-[#6D5AA6] px-6 py-3 rounded-xl font-medium">
            Enter as Parent
          </div>
        </Link>

        {/**Child profile */}
        <Link
          href={"/child"}
          className="bg-white rounded-3xl p-8 shadow-sm border border-[#E8E5EF] hover:shadow-lg hover:-translate-y-1 transition-all text-center"
        >
          <div className="text-5xl mb-5">🧒</div>

          <h2 className="text-2xl font-semibold text-[#344054]">Child</h2>

          <p className="text-[#667085] mt-3">
            View your tasks, earn points and trak your progress.
          </p>

          <div className="mt-6 inline-block bg-[#E7F3ED] text-[#438568] px-6 py-3 rounded-xl font-medium">
            Enter as Child
          </div>
        </Link>
      </div>
      <p className="text-sm text-[#98A2B3] mt-12">
        Making everyday family life easier.
      </p>
    </main>
  );
}
