import { ArrowUpIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

function Home() {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <h1>Testando fonte</h1>
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>
  );
}

export default Home;
