export default function Layout({ sidebar, children }) {
  return (
    <div className="flex">
      {sidebar}
      <main className="flex-1 min-h-screen">
        <div className="max-w-6xl mx-auto p-4">{children}</div>
      </main>
    </div>
  )
}
