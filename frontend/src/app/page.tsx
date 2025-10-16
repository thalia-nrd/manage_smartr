import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <Link href="/data-table">Data Table</Link>
      <Button variant="blue" href="/data-table">
        Blue
      </Button>
      <h1>H1 text-5xl</h1>
      <h2>H2 text-4xl</h2>
      <h3>H3 text-3xl</h3>
      <h4>H4 text-2xl</h4>
      <h5>H5 text-xl</h5>
      <div className="bg-blue-50 text-blue-500 p-4 rounded-xl font-extrabold border-6 border-real-white shadow m-8">
        Color Test
      </div>
      <Button size="lg" variant="outline" href="#123">
        gfggfghfgfg
      </Button>
      <div className="flex gap-4 m-4">
        <Button size="lg" icon={<ArrowRightIcon className="size-4" />}>
          lghgghhjgfggfghfgfg
        </Button>
        <Button size="md">md</Button>
        <Button size="sm">sm</Button>
      </div>
    </div>
  );
}
