const ProductCardSkeleton = () => {
  const skeleton = "animate-pulse rounded bg-gray-200";

  return (
    <article className="w-full rounded-md bg-white p-3 sm:p-4">
      {/* Header */}
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {/* Producer Profile */}
        <div className="flex items-center gap-2">
          <div className={`${skeleton} size-5 rounded-full`} />
          <div className={`${skeleton} hidden h-3 w-20 sm:block`} />
        </div>

        {/* Product Info */}
        <div className="flex flex-col items-center gap-2">
          <div className={`${skeleton} h-4 w-16`} />
          <div className={`${skeleton} h-3 w-28`} />
        </div>

        {/* Action Icons */}
        <div className="flex justify-end gap-1 sm:gap-3">
          <div className={`${skeleton} size-8 rounded-full`} />
          <div className={`${skeleton} size-8 rounded-full`} />
          <div className={`${skeleton} size-8 rounded-full`} />
        </div>
      </header>

      {/* Image Slider */}
      <main className="my-3">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-gray-200 animate-pulse">
          {/* Image Placeholder */}
          <div className="absolute inset-8 rounded-md bg-gray-100" />

          {/* Pagination */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
            <div className="h-2 w-5 rounded-full bg-gray-400" />
            <div className="size-2 rounded-full bg-gray-300" />
            <div className="size-2 rounded-full bg-gray-300" />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex min-w-0 items-center justify-center gap-1.5 rounded-md bg-gray-100 px-1.5 py-3 sm:gap-2"
          >
            <div className={`${skeleton} size-4 shrink-0 sm:size-5`} />
            <div className={`${skeleton} h-3 w-16 max-w-full`} />
          </div>
        ))}
      </footer>
    </article>
  );
};

export default ProductCardSkeleton;
