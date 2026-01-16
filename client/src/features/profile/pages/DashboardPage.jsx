import { Header } from "../../../components/layout/Header.jsx";
// import { useAuth } from "../../../auth/useAuth.js";
import { Search } from "../../../components/ui/search.jsx";
import { MatchingHeader } from "../../../components/ui/MatchingHeader.jsx";
import { MatchingList } from "../../../components/ui/MatchingList.jsx";

export const DashboardPage = () => {
  // const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-8 py-8 bg-[#e4f5fe]">
        <div className="space-y-6">
          <div className="flex items-start gap-6 relative">
            <div className="flex flex-col items-start gap-2 relative flex-1 grow-1">
              <h1 className="text-[40px] font-black tracking-tight leading-[1.18]">
                The Hub
              </h1>
              <p className="font-medium text-[#00000099] text-xl tracking-[-0.10px] leading-[30px]">
                Swap skills, level up and get rewarded.
              </p>
            </div>
            <Search />
          </div>

          <div className="flex flex-col gap-6 p-6 bg-white rounded-xl">
            <MatchingHeader />
            <MatchingList />
          </div>
        </div>
      </main>
    </div>
  );
};
