export default function CompetitionLoading() {
  return (
    <div className="min-h-screen bg-cel-cream text-cel-charcoal" aria-busy="true">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-32 md:grid-cols-12 md:pt-40">
        <div className="md:col-span-5">
          <div className="h-3 w-36 bg-cel-charcoal/10" />
          <div className="mt-6 aspect-[4/5] w-full bg-cel-off" />
        </div>
        <div className="md:col-span-7 space-y-6">
          <div className="h-12 w-3/4 bg-cel-charcoal/10" />
          <div className="space-y-3 pt-2">
            <div className="h-4 w-full bg-cel-charcoal/10" />
            <div className="h-4 w-5/6 bg-cel-charcoal/10" />
            <div className="h-4 w-2/3 bg-cel-charcoal/10" />
          </div>
          <div className="grid gap-6 border-y border-cel-charcoal/15 py-8 sm:grid-cols-3">
            <div className="h-12 bg-cel-charcoal/10" />
            <div className="h-12 bg-cel-charcoal/10" />
            <div className="h-12 bg-cel-charcoal/10" />
          </div>
          <div className="h-12 w-full bg-cel-charcoal/10" />
        </div>
      </div>
    </div>
  );
}
