import { useAuth } from "../context/AuthContext";
import HeroIllustration from "./HeroIllustration";

export default function WelcomeHeader() {
  const { user } = useAuth();
  const first =
    user?.name?.split(" ")[0] || "John";

  return (
    <section className="flex flex-col items-start gap-6 pb-2 pt-2 sm:gap-8 md:pt-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="min-w-0 flex-1 space-y-2 md:space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-white md:text-[2rem] lg:text-4xl">
          Welcome back, {first}! 👋
        </h1>
        <p className="max-w-lg text-base text-gray-400 md:text-lg">
          Here&apos;s what&apos;s happening with your
          leads today.
        </p>
      </div>
      <div className="w-full lg:w-auto lg:flex-shrink-0">
        <HeroIllustration />
      </div>
    </section>
  );
}
