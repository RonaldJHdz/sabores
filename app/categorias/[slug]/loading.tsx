import { PageHeadingSkeleton, RecipeGridSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <>
      <PageHeadingSkeleton />
      <RecipeGridSkeleton count={3} />
    </>
  );
}
