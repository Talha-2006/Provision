import { getEnabledSources } from "@/lib/sources";
import Research from "./research";

export default function Home() {
  return <Research sourceCount={getEnabledSources().length} />;
}
