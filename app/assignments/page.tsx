import AddComment from "@/components/common/addComment";
import { Counter } from "@/components/common/counter";
import ThemeToggle from "@/components/common/ThemeToggle";

export default function AssignmentsPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
      <h1>Assignments Page</h1>
      <Counter></Counter>
      <AddComment></AddComment>
      <ThemeToggle />
    </main>
  );
}
