
import Greeting from "@/components/Greeting";
import Counter from "@/components/Counter";

export default function Page() {
  return (
    <section>
      <Greeting name="Vermen" />
      <Counter />
      <p>Follow <code>PLAN.md</code> to branch/commit/PR through the tutorial.</p>
    </section>
  );
}
