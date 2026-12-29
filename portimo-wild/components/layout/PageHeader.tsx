export function PageHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="wrap grid gap-x-10 gap-y-6 pt-32 pb-12 md:pt-40 md:pb-16 lg:grid-cols-12 lg:items-end">
      <h1 className="title-lg lg:col-span-7">{title}</h1>
      {lead && <p className="max-w-[46ch] text-lg text-muted lg:col-span-5 lg:pb-1.5">{lead}</p>}
    </header>
  );
}
