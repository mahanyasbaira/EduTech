import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Edu-Tech AI Admin</title>
      </Head>
      <main className="min-h-screen bg-slate-900 text-white">
        <section className="max-w-6xl mx-auto px-6 py-10">
          <h1 className="text-4xl font-semibold">Edu-Tech AI Dashboard</h1>
          <p className="mt-2 text-slate-300">
            Admin dashboard will visualize student funnel, AI recommendations, and payments.
          </p>
        </section>
      </main>
    </>
  );
}
