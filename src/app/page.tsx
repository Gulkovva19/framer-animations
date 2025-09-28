import Bounce from "./components/Bounce";
import StaggerList from "./components/StaggerList";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Bounce />
      <div className="flex gap-3">
        <Link
          href="/about"
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          О нас
        </Link>
        <Link
          href="/contact"
          className="px-4 py-2 rounded bg-gray-200 text-gray-900 hover:bg-gray-300 transition-colors"
        >
          Контакты
        </Link>
      </div>
      <StaggerList
        className="space-y-3"
        itemClassName="px-4 py-2 rounded bg-gray-100 text-gray-800"
        staggerPreset="slow"
        itemPreset="slideUp"
        springPreset="bouncy"
        delay={0.2}
        items={[
          "Первый элемент",
          "Второй элемент",
          "Третий элемент",
          "Четвертый элемент",
          "Пятый элемент",
        ]}
      />
    </div>
  );
}
