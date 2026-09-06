import { Skeleton } from "@/src/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array(3)
        .fill(0)
        .map((_, key) => (
          <div
            key={key}
            className="flex flex-col items-center p-6 border rounded-xl space-y-4 shadow-sm"
          >
            <Skeleton className="h-20 w-20 rounded-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-9 w-full rounded-md mt-2" />
          </div>
        ))}
    </div>
  );
}